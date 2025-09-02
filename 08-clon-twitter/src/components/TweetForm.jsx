import { useState } from "react";
import { TextField, Button, Box } from "@mui/material";
import { FaPaperPlane } from "react-icons/fa";

export const TweetForm = ({ onAddTweet }) => {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAddTweet(text);
    setText("");
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mb: 4 }}>
      <TextField
        label="¿Qué está pasando?"
        value={text}
        onChange={(e) => setText(e.target.value)}
        fullWidth
        multiline
        rows={3}
        sx={{ mb: 2 }}
      />
      <Button 
        variant="contained" 
        type="submit" 
        startIcon={<FaPaperPlane />}
        sx={{ 
          bgcolor: "#1DA1F2",
          '&:hover': {
            bgcolor: '#1a91da'
          }
        }}
      >
        Tweet
      </Button>
    </Box>
  );
};