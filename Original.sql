CREATE DATABASE  IF NOT EXISTS `coffeedb` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `coffeedb`;
-- MySQL dump 10.13  Distrib 8.0.45, for Win64 (x86_64)
--
-- Host: localhost    Database: coffeedb
-- ------------------------------------------------------
-- Server version	8.0.45

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `cafeterias`
--

DROP TABLE IF EXISTS `cafeterias`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cafeterias` (
  `id` int NOT NULL AUTO_INCREMENT,
  `usuario_id` int NOT NULL,
  `nome` varchar(150) NOT NULL,
  `descricao` text,
  `telefone` varchar(20) DEFAULT NULL,
  `endereco` varchar(255) DEFAULT NULL,
  `bairro` varchar(100) DEFAULT NULL,
  `cidade` varchar(100) DEFAULT NULL,
  `estado` varchar(2) DEFAULT NULL,
  `imagem` varchar(255) DEFAULT NULL,
  `tempo_entrega` varchar(30) DEFAULT NULL,
  `taxa_entrega` decimal(10,2) DEFAULT '0.00',
  `aberta` tinyint(1) DEFAULT '1',
  `logo` varchar(255) DEFAULT NULL,
  `imagem_capa` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `usuario_id` (`usuario_id`),
  CONSTRAINT `cafeterias_ibfk_1` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cafeterias`
--

LOCK TABLES `cafeterias` WRITE;
/*!40000 ALTER TABLE `cafeterias` DISABLE KEYS */;
INSERT INTO `cafeterias` VALUES (1,10,'O',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,0.00,1,NULL,NULL),(2,11,'CafeRyan',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,0.00,1,NULL,NULL),(3,12,'JCafe2','Cafe do J',NULL,NULL,NULL,NULL,NULL,NULL,'30 ',100.00,1,NULL,NULL),(4,13,'FCafe',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,0.00,1,NULL,NULL),(5,21,'CafeM','MMMM',NULL,NULL,NULL,NULL,NULL,NULL,'M',8.00,1,NULL,NULL),(6,22,'HCafe','H',NULL,NULL,NULL,NULL,NULL,NULL,'10',10.00,1,NULL,NULL);
/*!40000 ALTER TABLE `cafeterias` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cafeterias_especialidades`
--

DROP TABLE IF EXISTS `cafeterias_especialidades`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cafeterias_especialidades` (
  `cafeteria_id` int NOT NULL,
  `especialidade_id` int NOT NULL,
  PRIMARY KEY (`cafeteria_id`,`especialidade_id`),
  KEY `especialidade_id` (`especialidade_id`),
  CONSTRAINT `cafeterias_especialidades_ibfk_1` FOREIGN KEY (`cafeteria_id`) REFERENCES `cafeterias` (`id`),
  CONSTRAINT `cafeterias_especialidades_ibfk_2` FOREIGN KEY (`especialidade_id`) REFERENCES `especialidades` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cafeterias_especialidades`
--

LOCK TABLES `cafeterias_especialidades` WRITE;
/*!40000 ALTER TABLE `cafeterias_especialidades` DISABLE KEYS */;
INSERT INTO `cafeterias_especialidades` VALUES (1,1),(6,1),(2,2),(3,2),(6,2),(1,3),(3,3),(6,3);
/*!40000 ALTER TABLE `cafeterias_especialidades` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cafeterias_favoritas`
--

DROP TABLE IF EXISTS `cafeterias_favoritas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cafeterias_favoritas` (
  `id` int NOT NULL AUTO_INCREMENT,
  `cliente_id` int NOT NULL,
  `cafeteria_id` int NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `cliente_id` (`cliente_id`,`cafeteria_id`),
  KEY `cafeteria_id` (`cafeteria_id`),
  CONSTRAINT `cafeterias_favoritas_ibfk_1` FOREIGN KEY (`cliente_id`) REFERENCES `usuarios` (`id`),
  CONSTRAINT `cafeterias_favoritas_ibfk_2` FOREIGN KEY (`cafeteria_id`) REFERENCES `cafeterias` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cafeterias_favoritas`
--

LOCK TABLES `cafeterias_favoritas` WRITE;
/*!40000 ALTER TABLE `cafeterias_favoritas` DISABLE KEYS */;
/*!40000 ALTER TABLE `cafeterias_favoritas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cartoes`
--

DROP TABLE IF EXISTS `cartoes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cartoes` (
  `id` int NOT NULL AUTO_INCREMENT,
  `cliente_id` int NOT NULL,
  `titular` varchar(100) NOT NULL,
  `numero_final` char(4) NOT NULL,
  `bandeira` varchar(30) DEFAULT NULL,
  `validade_mes` int DEFAULT NULL,
  `validade_ano` int DEFAULT NULL,
  `token_pagamento` varchar(255) DEFAULT NULL,
  `principal` tinyint(1) DEFAULT '0',
  `criado_em` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `cliente_id` (`cliente_id`),
  CONSTRAINT `cartoes_ibfk_1` FOREIGN KEY (`cliente_id`) REFERENCES `usuarios` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cartoes`
--

LOCK TABLES `cartoes` WRITE;
/*!40000 ALTER TABLE `cartoes` DISABLE KEYS */;
/*!40000 ALTER TABLE `cartoes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `enderecos`
--

DROP TABLE IF EXISTS `enderecos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `enderecos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `cliente_id` int NOT NULL,
  `apelido` varchar(50) DEFAULT NULL,
  `cep` varchar(9) DEFAULT NULL,
  `rua` varchar(150) NOT NULL,
  `numero` varchar(20) DEFAULT NULL,
  `complemento` varchar(100) DEFAULT NULL,
  `bairro` varchar(100) DEFAULT NULL,
  `cidade` varchar(100) DEFAULT NULL,
  `estado` varchar(2) DEFAULT NULL,
  `principal` tinyint(1) DEFAULT '0',
  PRIMARY KEY (`id`),
  KEY `cliente_id` (`cliente_id`),
  CONSTRAINT `enderecos_ibfk_1` FOREIGN KEY (`cliente_id`) REFERENCES `usuarios` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `enderecos`
--

LOCK TABLES `enderecos` WRITE;
/*!40000 ALTER TABLE `enderecos` DISABLE KEYS */;
/*!40000 ALTER TABLE `enderecos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `especialidades`
--

DROP TABLE IF EXISTS `especialidades`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `especialidades` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(30) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `nome` (`nome`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `especialidades`
--

LOCK TABLES `especialidades` WRITE;
/*!40000 ALTER TABLE `especialidades` DISABLE KEYS */;
INSERT INTO `especialidades` VALUES (2,'Brunch'),(1,'Café especial'),(3,'Doces');
/*!40000 ALTER TABLE `especialidades` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `historico_pedidos`
--

DROP TABLE IF EXISTS `historico_pedidos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `historico_pedidos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `pedido_id` int NOT NULL,
  `status` varchar(30) NOT NULL,
  `atualizado_em` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `pedido_id` (`pedido_id`),
  CONSTRAINT `historico_pedidos_ibfk_1` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `historico_pedidos`
--

LOCK TABLES `historico_pedidos` WRITE;
/*!40000 ALTER TABLE `historico_pedidos` DISABLE KEYS */;
/*!40000 ALTER TABLE `historico_pedidos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `itens_pedido`
--

DROP TABLE IF EXISTS `itens_pedido`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `itens_pedido` (
  `id` int NOT NULL AUTO_INCREMENT,
  `pedido_id` int NOT NULL,
  `produto_id` int NOT NULL,
  `quantidade` int NOT NULL,
  `preco_unitario` decimal(10,2) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `pedido_id` (`pedido_id`),
  KEY `produto_id` (`produto_id`),
  CONSTRAINT `itens_pedido_ibfk_1` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`),
  CONSTRAINT `itens_pedido_ibfk_2` FOREIGN KEY (`produto_id`) REFERENCES `produtos` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `itens_pedido`
--

LOCK TABLES `itens_pedido` WRITE;
/*!40000 ALTER TABLE `itens_pedido` DISABLE KEYS */;
/*!40000 ALTER TABLE `itens_pedido` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pagamentos`
--

DROP TABLE IF EXISTS `pagamentos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `pagamentos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `pedido_id` int NOT NULL,
  `metodo` enum('cartao','pix','dinheiro') NOT NULL,
  `status` enum('pendente','aprovado','recusado','reembolsado') DEFAULT 'pendente',
  `valor` decimal(10,2) NOT NULL,
  `criado_em` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `pedido_id` (`pedido_id`),
  CONSTRAINT `pagamentos_ibfk_1` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pagamentos`
--

LOCK TABLES `pagamentos` WRITE;
/*!40000 ALTER TABLE `pagamentos` DISABLE KEYS */;
/*!40000 ALTER TABLE `pagamentos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pedidos`
--

DROP TABLE IF EXISTS `pedidos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `pedidos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `cliente_id` int NOT NULL,
  `status` enum('pendente','recebido','em_preparo','a_caminho','entregue','cancelado') DEFAULT 'pendente',
  `valor_total` decimal(10,2) NOT NULL,
  `criado_em` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `cafeteria_id` int DEFAULT NULL,
  `endereco_id` int DEFAULT NULL,
  `observacao` text,
  `taxa_entrega` decimal(10,2) DEFAULT '0.00',
  `atualizado_em` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `cliente_id` (`cliente_id`),
  KEY `cafeteria_id` (`cafeteria_id`),
  KEY `endereco_id` (`endereco_id`),
  CONSTRAINT `pedidos_ibfk_1` FOREIGN KEY (`cliente_id`) REFERENCES `usuarios` (`id`),
  CONSTRAINT `pedidos_ibfk_2` FOREIGN KEY (`cafeteria_id`) REFERENCES `cafeterias` (`id`),
  CONSTRAINT `pedidos_ibfk_3` FOREIGN KEY (`endereco_id`) REFERENCES `enderecos` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pedidos`
--

LOCK TABLES `pedidos` WRITE;
/*!40000 ALTER TABLE `pedidos` DISABLE KEYS */;
/*!40000 ALTER TABLE `pedidos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `produtos`
--

DROP TABLE IF EXISTS `produtos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `produtos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `loja_id` int NOT NULL,
  `nome` varchar(150) NOT NULL,
  `descricao` text,
  `preco` decimal(10,2) NOT NULL,
  `categoria` varchar(50) DEFAULT NULL,
  `imagem` varchar(255) DEFAULT NULL,
  `estoque` int DEFAULT '0',
  `disponivel` tinyint(1) DEFAULT '1',
  `destaque` tinyint(1) DEFAULT '0',
  `criado_em` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `produtos_ibfk_1` (`loja_id`),
  CONSTRAINT `produtos_ibfk_1` FOREIGN KEY (`loja_id`) REFERENCES `cafeterias` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `produtos`
--

LOCK TABLES `produtos` WRITE;
/*!40000 ALTER TABLE `produtos` DISABLE KEYS */;
INSERT INTO `produtos` VALUES (1,3,'Cafe',NULL,100.00,'Cafés',NULL,0,1,0,'2026-12-08 05:38:53'),(2,4,'CafeF',NULL,1.00,'Cafés',NULL,0,1,0,'2026-12-08 05:46:51'),(3,4,'CafeComida?',NULL,122.00,'Comidas',NULL,0,1,0,'2026-12-08 05:48:48'),(4,3,'ll',NULL,78.00,'Comidas',NULL,0,1,0,'2026-12-08 06:48:56'),(5,6,'HCOFFEE',NULL,20.00,'Cafés',NULL,0,1,0,'2026-12-08 23:05:31'),(6,6,'HCOMES',NULL,20.00,'Comidas',NULL,0,1,0,'2026-12-08 23:05:41');
/*!40000 ALTER TABLE `produtos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuarios`
--

DROP TABLE IF EXISTS `usuarios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuarios` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `senha` varchar(255) NOT NULL,
  `tipoConta` enum('cliente','loja') NOT NULL,
  `cnpj` varchar(18) DEFAULT NULL,
  `criado_em` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `telefone` varchar(20) DEFAULT NULL,
  `cpf` varchar(14) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`),
  UNIQUE KEY `cnpj` (`cnpj`),
  UNIQUE KEY `cpf` (`cpf`)
) ENGINE=InnoDB AUTO_INCREMENT=23 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuarios`
--

LOCK TABLES `usuarios` WRITE;
/*!40000 ALTER TABLE `usuarios` DISABLE KEYS */;
INSERT INTO `usuarios` VALUES (1,'Ryan Matos da Silva','Ryan@gmail','$2b$10$25h6RymeWnfJ4uJIxdbsr.Yf4dm9JlN7g7AniVl6FJ7BAzcziRIsW','cliente',NULL,'2026-12-07 18:20:46','',''),(2,'RyanLoja','Ryan@gamilLoja','$2b$10$HWgSlNrUnpHhmWsqKd3T4ukugBqiV4lX7gYfjvCK1CkCH0z/sCxee','loja','RyanCNPJ','2026-12-07 18:22:31',NULL,NULL),(3,'R','R@R','$2b$10$KpYxtFsDghuwD74Q6l8Qre4FXHBqf6MHpgsOVf5ggb6IBIIy9Am2e','cliente',NULL,'2026-12-07 20:01:46',NULL,NULL),(4,'R','R@R2','$2b$10$uzZJmVjFSH.hEF9jWr5KKezrm23boQq3EVBTuLGgwu6nL8AcZNXoe','loja','R','2026-12-07 20:07:59',NULL,NULL),(7,'RyanC','Ryan@C','$2b$10$Az/AoZapaiKSN/JEfeDkSewm3/x3c1idKAVM2OWlDghzmU4c0w/Hi','loja','RyanCNPJ.','2026-12-07 22:48:25',NULL,NULL),(8,'E','E@E','$2b$10$N2tE4EpMslAidrFuH6zZpuvjGrSxbTLylkWN6JOj/TqcHMyBTGOVS','loja','E','2026-12-08 04:26:10',NULL,NULL),(9,'S','S@S','$2b$10$E0geh0q8J2LSV0F2kS5b7elabKft/dCoRV7d5EBR3CAnNHgI/dYL2','loja','S','2026-12-08 05:08:54',NULL,NULL),(10,'O','O@O','$2b$10$S.nDyo6tn7zVKcOEjb4OzO3I5taKi0CiHmTI5m5xcH3eMSAaWu5nC','loja','O','2026-12-08 05:11:42',NULL,NULL),(11,'Ryan','Rya@n','$2b$10$I8PCiTb6foG5vEQ70WfH6.LHR7BWFnAJd5zGv39crgTl68CoGwMZ.','loja','2','2026-12-08 05:12:46',NULL,NULL),(12,'J','J@J','$2b$10$/9a6o1mUHnYh8vVZtycTB.pJuSTCiB27hf1GFBueeP3/SErp.a2rm','loja','J','2026-12-08 05:28:40',NULL,NULL),(13,'F','F@F','$2b$10$j6M/IPZCfUL2g6n4ROiV8eyhUbmJeduKFgq2i/tb3yukidE51Hf36','loja','F','2026-12-08 05:46:39',NULL,NULL),(14,'G','G@G','$2b$10$p3RmICDj28ZbX5cC.7KyWea0sXXAiSa78Jpm1lSgHSoH79hN7I0zy','cliente',NULL,'2026-12-08 06:49:46',NULL,NULL),(15,'P','P@P','$2b$10$BN0JMG7MHX1mPCL00fYEVeQKmnjwkTfevBy1Bt2lJmQjFvSB1odN2','cliente',NULL,'2026-12-08 21:13:50',NULL,NULL),(21,'M','M@MM','$2b$10$lSRQI2DDx332KmfKKhXGXe7lELgnOb0x1D0yqDes.fmKClhrNdch2','loja','m','2026-12-08 22:43:09',NULL,NULL),(22,'H','H@H','$2b$10$T.LI/cLZ1iDoXnhQbyGsNONHOzVnxUlq/269MwzaHADuoeLjRDS4m','loja','H','2026-12-08 23:04:11',NULL,NULL);
/*!40000 ALTER TABLE `usuarios` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-08 23:22:41
