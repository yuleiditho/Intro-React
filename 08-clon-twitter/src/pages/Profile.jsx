import { useAuth } from "../hooks/useAuth";
import { useParams } from "react-router-dom";
import { Typography, Button, Box, Paper } from "@mui/material";
import { FaUser, FaSignOutAlt } from "react-icons/fa";

const Profile = () => {
  const { logout, user } = useAuth();
  const { id } = useParams();

  return (
    <Box sx={{ maxWidth: 600, mx: "auto" }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
          <FaUser style={{ fontSize: "2rem", color: "#1DA1F2", marginRight: "1rem" }} />
          <Typography variant="h4" component="h1">
            Perfil de Usuario
          </Typography>
        </Box>
        
        <Typography variant="h6" sx={{ mb: 2 }}>
          Nombre de usuario: {id || user?.username}
        </Typography>
        
        <Typography variant="body1" sx={{ mb: 3 }}>
          Bienvenido a tu perfil de Twitter Clone. Aquí puedes gestionar tu información personal y configuraciones.
        </Typography>
        
        <Button 
          onClick={logout} 
          variant="outlined" 
          startIcon={<FaSignOutAlt />}
          sx={{ 
            color: "#e0245e",
            borderColor: "#e0245e",
            '&:hover': {
              backgroundColor: '#ffeef2',
              borderColor: '#e0245e'
            }
          }}
        >
          Cerrar sesión
        </Button>
      </Paper>
    </Box>
  );
};

export default Profile;