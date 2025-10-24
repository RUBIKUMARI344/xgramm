import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import FollowButton from "../components/FollowButton";
import UserPostsGrid from "../components/UserPostsGrid";

function ProfilePage({ user }) {
  const [profile, setProfile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchUser() {
      if (!user) return;
      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);
      if (userSnap.exists()) setProfile(userSnap.data());
    }
    fetchUser();
  }, [user]);

  if (!profile) return <div>Loading Profile...</div>;

  return (
    <div style={{ maxWidth: 400, margin: "auto", padding: 20 }}>
      <img
        src={profile.photoURL || "/default-profile.png"}
        alt="Profile"
        style={{ width: 100, height: 100, borderRadius: "50%", objectFit: "cover" }}
      />
      <h2>{profile.name || "Name"}</h2>
      <p>@{profile.username}</p>
      <p>{profile.bio}</p>
      <p>Mood: {profile.mood}</p>
      <p>Coins: <b>{profile.coins}</b></p>
      <div>
        <span>Followers: {profile.followers?.length || 0}</span> |{" "}
        <span>Following: {profile.following?.length || 0}</span>
      </div>
      <div>
        <span>Posts: {profile.postsCount || 0}</span> |{" "}
        <span>Stories: {profile.storyCount || 0}</span>
      </div>
      <FollowButton
        currentUid={user.uid}
        targetUid={profile.uid}
        followers={profile.followers}
      />
      <button onClick={() => navigate("/edit-profile")}>Edit Profile</button>
      {/* Grid/List of user's posts here */}
      <UserPostsGrid userId={profile.uid} />
    </div>
  );
}

export default ProfilePage;