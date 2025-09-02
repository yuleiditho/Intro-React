import { Card, CardContent, Typography, IconButton } from "@mui/material";
import { FaHeart, FaRegHeart } from "react-icons/fa";

export const Tweet = ({ tweet, onLike }) => (
  <Card sx={{ 
    mb: 2, 
    bgcolor: "#fff", 
    border: "1px solid #e1e8ed", 
    borderRadius: 2,
    '&:hover': {
      backgroundColor: '#f5f8fa'
    }
  }}>
    <CardContent>
      <Typography variant="body1" sx={{ color: "#14171a", mb: 1 }}>
        {tweet.text}
      </Typography>
      <IconButton
        onClick={() => onLike(tweet.id)}
        sx={{ color: tweet.liked ? "#e0245e" : "#657786" }}
      >
        {tweet.liked ? <FaHeart /> : <FaRegHeart />}
        <Typography variant="body2" sx={{ ml: 0.5 }}>
          {tweet.likes}
        </Typography>
      </IconButton>
    </CardContent>
  </Card>
);