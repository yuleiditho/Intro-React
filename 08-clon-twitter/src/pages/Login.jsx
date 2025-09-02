import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { TextField, Button, Box, Typography, Paper } from "@mui/material";
import { FaTwitter } from "react-icons/fa";
import { useAuth } from "../hooks/useAuth";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    try {
      await login(username, password);
      navigate("/");
    } catch (err) {
      setError(err.message || "Error al iniciar sesión");
    }
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
      <Paper elevation={3} sx={{ p: 4, maxWidth: 400, width: "100%" }}>
        <Box sx={{ textAlign: "center", mb: 3 }}>
          <FaTwitter style={{ fontSize: "40px", color: "#1DA1F2" }} />
          <Typography variant="h5" sx={{ mt: 1, fontWeight: 600 }}>
            Iniciar Sesión
          </Typography>
        </Box>
        
        <form onSubmit={handleSubmit}>
          <TextField
            label="Usuario"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            fullWidth
            required
            sx={{ mb: 2 }}
          />
          <TextField
            label="Contraseña"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            fullWidth
            required
            sx={{ mb: 3 }}
          />
          
          {error && (
            <Typography color="error" sx={{ mb: 2 }}>
              {error}
            </Typography>
          )}
          
          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ 
              bgcolor: "#1DA1F2",
              '&:hover': {
                bgcolor: '#1a91da'
              }
            }}
          >
            Iniciar Sesión
          </Button>
        </form>
      </Paper>
    </Box>
  );
};

export default Login;