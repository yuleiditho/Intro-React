import { useState, useEffect } from "react";
import { TweetForm } from "../components/TweetForm";
import { TweetList } from "../components/TweetList";
import { Typography } from "@mui/material";

const Home = () => {
  const [tweets, setTweets] = useState([]);

  useEffect(() => {
    const storedTweets = JSON.parse(localStorage.getItem("tweets")) || [];
    setTweets(storedTweets);
  }, []);

  useEffect(() => {
    localStorage.setItem("tweets", JSON.stringify(tweets));
  }, [tweets]);

  const addTweet = (text) => {
    const newTweet = {
      id: Date.now(),
      text,
      likes: 0,
      liked: false,
      timestamp: new Date().toISOString()
    };
    setTweets([newTweet, ...tweets]);
  };

  const likeTweet = (id) => {
    setTweets(tweets.map(tweet => 
      tweet.id === id 
        ? { 
            ...tweet, 
            likes: tweet.liked ? tweet.likes - 1 : tweet.likes + 1,
            liked: !tweet.liked
          } 
        : tweet
    ));
  };

  return (
    <div>
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
        Inicio
      </Typography>
      <TweetForm onAddTweet={addTweet} />
      <TweetList tweets={tweets} onLike={likeTweet} />
    </div>
  );
};

export default Home;