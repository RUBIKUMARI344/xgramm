import React, { useState, useEffect } from "react";
import { followUser, unfollowUser } from "../utils/FollowUnfollow";

export default function FollowButton({ currentUid, targetUid, followers }) {
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    setIsFollowing(followers && followers.includes(currentUid));
  }, [followers, currentUid]);

  const handleFollow = async () => {
    await followUser(currentUid, targetUid);
    setIsFollowing(true);
  };

  const handleUnfollow = async () => {
    await unfollowUser(currentUid, targetUid);
    setIsFollowing(false);
  };

  return (
    <>
      {isFollowing ? (
        <button onClick={handleUnfollow} style={{ background: "#eee", color: "#c13584", borderRadius: 6, padding: "8px 16px" }}>
          Unfollow
        </button>
      ) : (
        <button onClick={handleFollow} style={{ background: "#c13584", color: "#fff", borderRadius: 6, padding: "8px 16px" }}>
          Follow
        </button>
      )}
    </>
  );
}