import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { FaHome, FaUser, FaSignInAlt, FaSignOutAlt } from "react-icons/fa";

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  
  return (
    <AppBar position="static" elevation={1} sx={{ bgcolor: "#1DA1F2", color: "white" }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
          Twitter Clone
        </Typography>
        <Button 
          color="inherit" 
          component={Link} 
          to="/" 
          startIcon={<FaHome style={{ fontSize: "18px" }} />}
        >
          Inicio
        </Button>
        <Button 
          color="inherit" 
          component={Link} 
          to="/profile" 
          startIcon={<FaUser style={{ fontSize: "18px" }} />}
        >
          Perfil
        </Button>
        {isAuthenticated ? (
          <Button 
            color="inherit" 
            onClick={logout} 
            startIcon={<FaSignOutAlt style={{ fontSize: "18px" }} />}
          >
            Cerrar sesión
          </Button>
        ) : (
          <Button 
            color="inherit" 
            component={Link} 
            to="/login" 
            startIcon={<FaSignInAlt style={{ fontSize: "18px" }} />}
          >
            Login
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;