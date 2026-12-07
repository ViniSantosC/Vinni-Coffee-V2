
import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const RotaPrivada = ({ children, tipoPermitido }) => {
    const storedToken = localStorage.getItem("token");

    if (!storedToken) {
        return <Navigate to="/login" replace />;
    }

    try {
        const token = jwtDecode(storedToken);

        if (!token.exp || token.exp * 1000 <= Date.now()) {
            localStorage.removeItem("token");
            return <Navigate to="/login" replace />;
        }

        if (tipoPermitido && token.tipoConta !== tipoPermitido) {
            return <h2>Não tem permição para essa tela</h2>
        }

        return children;

    } catch (error) {
        localStorage.removeItem("token");
        return <Navigate to="/login" replace />;
    }
};

export default RotaPrivada;
