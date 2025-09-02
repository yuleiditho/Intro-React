import { Tweet } from "./Tweet";
import { FaHeart, FaRegHeart } from "react-icons/fa";

export const TweetList = ({ tweets, onLike }) => (
  <div>
    {tweets.map((tweet) => (
      <Tweet key={tweet.id} tweet={tweet} onLike={onLike} />
    ))}
  </div>
);