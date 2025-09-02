import { Typography, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";
import { FaExclamationTriangle } from "react-icons/fa";

const NotFound = () => {
  return (
    <Box sx={{ textAlign: "center", paddingTop: "2rem" }}>
      <FaExclamationTriangle 
        style={{ fontSize: "4rem", color: "#b929ad", marginBottom: "1rem" }} 
      />
      <Typography variant="h3" sx={{ color: "#b929ad", mb: 2 }}>
        404
      </Typography>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Página no encontrada
      </Typography>
      <Typography variant="body1" sx={{ mb: 4 }}>
        La ruta que estás buscando no existe o ha sido movida.
      </Typography>
      <Button 
        variant="contained" 
        component={Link} 
        to="/" 
        sx={{ 
          bgcolor: "#1DA1F2",
          '&:hover': {
            bgcolor: '#1a91da'
          }
        }}
      >
        Volver al inicio
      </Button>
    </Box>
  );
};

export default NotFound;