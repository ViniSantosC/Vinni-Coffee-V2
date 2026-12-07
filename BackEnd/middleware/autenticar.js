
import jwt from "jsonwebtoken";

export default function autenticar(req, res, next) {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            message: "Token não informado"
        });
    }

    const [, token] = authHeader.split(" ");

    if (!token) {
        return res.status(401).json({
            message: "Token inválido"
        });
    }

    try {

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.usuario = {
            id: decoded.id,
            tipoConta: decoded.tipoConta
        };

        next();

    } catch (error) {

        return res.status(401).json({
            message: "Token inválido ou expirado"
        });

    }
}
