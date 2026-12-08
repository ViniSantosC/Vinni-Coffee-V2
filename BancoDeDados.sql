        CREATE DATABASE IF NOT EXISTS vinnicoffee
        CHARACTER SET utf8mb4
        COLLATE utf8mb4_unicode_ci;

        USE vinnicoffee;

        -- Usuários: clientes e proprietários de lojas
        CREATE TABLE usuarios (
            id INT AUTO_INCREMENT PRIMARY KEY,
            nome VARCHAR(100) NOT NULL,
            email VARCHAR(150) NOT NULL UNIQUE,
            senha VARCHAR(255) NOT NULL,
            tipoConta ENUM('cliente', 'loja', 'admin') NOT NULL,
            telefone VARCHAR(20),
            cpf VARCHAR(14) UNIQUE,
            cnpj VARCHAR(18) UNIQUE,
            criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                ON UPDATE CURRENT_TIMESTAMP
        );

        CREATE TABLE cafeterias (
            id INT AUTO_INCREMENT PRIMARY KEY,
            usuario_id INT NOT NULL UNIQUE,
            nome VARCHAR(150) NOT NULL,
            descricao TEXT,
            telefone VARCHAR(20),
            imagem VARCHAR(255),
            rua VARCHAR(150),
            numero VARCHAR(20),
            complemento VARCHAR(100),
            bairro VARCHAR(100),
            cidade VARCHAR(100),
            estado VARCHAR(50),
            cep VARCHAR(10),
            taxa_entrega DECIMAL(10,2) NOT NULL DEFAULT 0.00,
            tempo_entrega_min INT,
            tempo_entrega_max INT,
            aberta BOOLEAN DEFAULT TRUE,
            criada_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

            FOREIGN KEY (usuario_id)
                REFERENCES usuarios(id)
        );

        CREATE TABLE categorias (
            id INT AUTO_INCREMENT PRIMARY KEY,
            nome VARCHAR(80) NOT NULL UNIQUE
        );

        CREATE TABLE produtos (
            id INT AUTO_INCREMENT PRIMARY KEY,
            loja_id INT NOT NULL,
            categoria_id INT,
            nome VARCHAR(150) NOT NULL,
            descricao TEXT,
            preco DECIMAL(10,2) NOT NULL,
            imagem VARCHAR(255),
            estoque INT NOT NULL DEFAULT 0,
            disponivel BOOLEAN DEFAULT TRUE,
            destaque BOOLEAN DEFAULT FALSE,
            criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                ON UPDATE CURRENT_TIMESTAMP,

            FOREIGN KEY (loja_id)
                REFERENCES cafeterias(id),

            FOREIGN KEY (categoria_id)
                REFERENCES categorias(id),

            CHECK (preco >= 0),
            CHECK (estoque >= 0)
        );

        INSERT INTO categorias (nome) VALUES
        ('Cafés moídos'),
        ('Cafés em grãos'),
        ('Bebidas'),
        ('Doces'),
        ('Acompanhamentos');

        CREATE TABLE enderecos (
            id INT AUTO_INCREMENT PRIMARY KEY,
            cliente_id INT NOT NULL,
            apelido VARCHAR(50),
            cep VARCHAR(10) NOT NULL,
            rua VARCHAR(150) NOT NULL,
            numero VARCHAR(20) NOT NULL,
            complemento VARCHAR(100),
            bairro VARCHAR(100) NOT NULL,
            cidade VARCHAR(100) NOT NULL,
            estado VARCHAR(50) NOT NULL,
            principal BOOLEAN DEFAULT FALSE,
            criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

            FOREIGN KEY (cliente_id)
                REFERENCES usuarios(id)
        );

        CREATE TABLE cafeterias_favoritas (
            id INT AUTO_INCREMENT PRIMARY KEY,
            cliente_id INT NOT NULL,
            cafeteria_id INT NOT NULL,
            criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

            FOREIGN KEY (cliente_id)
                REFERENCES usuarios(id),

            FOREIGN KEY (cafeteria_id)
                REFERENCES cafeterias(id),

            UNIQUE (cliente_id, cafeteria_id)
        );

        CREATE TABLE carrinhos (
            id INT AUTO_INCREMENT PRIMARY KEY,
            cliente_id INT NOT NULL,
            cafeteria_id INT NOT NULL,
            criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                ON UPDATE CURRENT_TIMESTAMP,

            FOREIGN KEY (cliente_id)
                REFERENCES usuarios(id),

            FOREIGN KEY (cafeteria_id)
                REFERENCES cafeterias(id),

            UNIQUE (cliente_id)
        );

        CREATE TABLE itens_carrinho (
            id INT AUTO_INCREMENT PRIMARY KEY,
            carrinho_id INT NOT NULL,
            produto_id INT NOT NULL,
            quantidade INT NOT NULL DEFAULT 1,
            observacao TEXT,

            FOREIGN KEY (carrinho_id)
                REFERENCES carrinhos(id)
                ON DELETE CASCADE,

            FOREIGN KEY (produto_id)
                REFERENCES produtos(id),

            UNIQUE (carrinho_id, produto_id),

            CHECK (quantidade > 0)
        );

        CREATE TABLE cartoes (
            id INT AUTO_INCREMENT PRIMARY KEY,
            cliente_id INT NOT NULL,
            titular VARCHAR(100) NOT NULL,
            numero_final CHAR(4) NOT NULL,
            bandeira VARCHAR(30),
            validade_mes INT,
            validade_ano INT,
            token_pagamento VARCHAR(255) NOT NULL,
            principal BOOLEAN DEFAULT FALSE,
            criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

            FOREIGN KEY (cliente_id)
                REFERENCES usuarios(id),

            CHECK (validade_mes BETWEEN 1 AND 12)
        );

        CREATE TABLE pedidos (
            id INT AUTO_INCREMENT PRIMARY KEY,
            cliente_id INT NOT NULL,
            cafeteria_id INT NOT NULL,
            endereco_id INT,

            status ENUM(
                'pendente',
                'recebido',
                'em_preparo',
                'a_caminho',
                'entregue',
                'cancelado'
            ) DEFAULT 'pendente',

            subtotal DECIMAL(10,2) NOT NULL,
            taxa_entrega DECIMAL(10,2) NOT NULL DEFAULT 0.00,
            valor_total DECIMAL(10,2) NOT NULL,
            observacao TEXT,

            endereco_rua VARCHAR(150) NOT NULL,
            endereco_numero VARCHAR(20) NOT NULL,
            endereco_complemento VARCHAR(100),
            endereco_bairro VARCHAR(100) NOT NULL,
            endereco_cidade VARCHAR(100) NOT NULL,
            endereco_estado VARCHAR(50) NOT NULL,
            endereco_cep VARCHAR(10) NOT NULL,

            criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                ON UPDATE CURRENT_TIMESTAMP,

            FOREIGN KEY (cliente_id)
                REFERENCES usuarios(id),

            FOREIGN KEY (cafeteria_id)
                REFERENCES cafeterias(id),

            FOREIGN KEY (endereco_id)
                REFERENCES enderecos(id)
                ON DELETE SET NULL,

            CHECK (subtotal >= 0),
            CHECK (taxa_entrega >= 0),
            CHECK (valor_total >= 0)
        );

        CREATE TABLE itens_pedido (
            id INT AUTO_INCREMENT PRIMARY KEY,
            pedido_id INT NOT NULL,
            produto_id INT,
            nome_produto VARCHAR(150) NOT NULL,
            quantidade INT NOT NULL,
            preco_unitario DECIMAL(10,2) NOT NULL,
            observacao TEXT,

            FOREIGN KEY (pedido_id)
                REFERENCES pedidos(id)
                ON DELETE CASCADE,

            FOREIGN KEY (produto_id)
                REFERENCES produtos(id)
                ON DELETE SET NULL,

            CHECK (quantidade > 0),
            CHECK (preco_unitario >= 0)
        );

        CREATE TABLE pagamentos (
            id INT AUTO_INCREMENT PRIMARY KEY,
            pedido_id INT NOT NULL,
            cartao_id INT,

            metodo ENUM(
                'cartao',
                'pix',
                'dinheiro'
            ) NOT NULL,

            status ENUM(
                'pendente',
                'aprovado',
                'recusado',
                'reembolsado'
            ) DEFAULT 'pendente',

            valor DECIMAL(10,2) NOT NULL,
            gateway VARCHAR(50),
            transacao_id VARCHAR(255),
            criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                ON UPDATE CURRENT_TIMESTAMP,

            FOREIGN KEY (pedido_id)
                REFERENCES pedidos(id),

            FOREIGN KEY (cartao_id)
                REFERENCES cartoes(id)
                ON DELETE SET NULL,

            CHECK (valor >= 0)
        );

        CREATE TABLE historico_pedidos (
            id INT AUTO_INCREMENT PRIMARY KEY,
            pedido_id INT NOT NULL,
            status ENUM(
                'pendente',
                'recebido',
                'em_preparo',
                'a_caminho',
                'entregue',
                'cancelado'
            ) NOT NULL,
            descricao VARCHAR(255),
            atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

            FOREIGN KEY (pedido_id)
                REFERENCES pedidos(id)
                ON DELETE CASCADE
        );

        CREATE INDEX idx_produtos_loja
        ON produtos(loja_id);

        CREATE INDEX idx_produtos_categoria
        ON produtos(categoria_id);

        CREATE INDEX idx_pedidos_cliente
        ON pedidos(cliente_id);

        CREATE INDEX idx_pedidos_cafeteria
        ON pedidos(cafeteria_id);

        CREATE INDEX idx_pedidos_status
        ON pedidos(status);

        CREATE INDEX idx_pedidos_data
        ON pedidos(criado_em);

        CREATE INDEX idx_historico_pedido
        ON historico_pedidos(pedido_id);



        CREATE USER 'vinni_app'@'localhost'
        IDENTIFIED BY 'SENHA_FORTE_AQUI';

        GRANT SELECT, INSERT, UPDATE, DELETE
        ON vinnicoffee.*
        TO 'vinni_app'@'localhost';

        FLUSH PRIVILEGES;

    ALTER TABLE produtos
    ADD COLUMN tipo ENUM('quente', 'gelado', 'comida')
    NOT NULL DEFAULT 'quente';

        talvez
        ALTER TABLE produtos
        RENAME COLUMN loja_id TO cafeteria_id;

    ALTER TABLE cafeterias
    ADD COLUMN imagem_capa VARCHAR(255),
    ADD COLUMN tempo_preparo_min INT,
    ADD COLUMN tempo_preparo_max INT,
    ADD COLUMN tipo_recebimento ENUM(
        'entrega_retirada',
        'somente_entrega',
        'somente_retirada'
    ) DEFAULT 'entrega_retirada';

    ALTER TABLE produtos
    ADD COLUMN status ENUM(
        'ativo',
        'rascunho'
    ) NOT NULL DEFAULT 'ativo';

    ALTER TABLE produtos
    ADD COLUMN tipo ENUM(
        'quente',
        'gelado',
        'comida'
    ) NOT NULL DEFAULT 'quente';

    ALTER TABLE pedidos
    MODIFY COLUMN status ENUM(
        'pendente',
        'recebido',
        'em_preparo',
        'pronto',
        'a_caminho',
        'entregue',
        'cancelado'
    ) DEFAULT 'pendente';