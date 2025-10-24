import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import { doc, updateDoc, getDoc } from "firebase/firestore";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function EditProfile({ user }) {
  const [profile, setProfile] = useState({});
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchProfile() {
      if (!user) return;
      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);
      if (userSnap.exists()) setProfile(userSnap.data());
    }
    fetchProfile();
  }, [user]);

  const handlePhotoChange = (e) => {
    setPhoto(e.target.files[0]);
    setPreview(URL.createObjectURL(e.target.files[0]));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    let photoURL = profile.photoURL;

    if (photo) {
      const formData = new FormData();
      formData.append("file", photo);
      formData.append("upload_preset", "YOUR_UPLOAD_PRESET");
      const cloudName = "YOUR_CLOUD_NAME";
      const url = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;
      const res = await axios.post(url, formData);
      photoURL = res.data.secure_url;
    }

    const userRef = doc(db, "users", user.uid);
    await updateDoc(userRef, {
      name: profile.name,
      username: profile.username,
      bio: profile.bio,
      mood: profile.mood,
      photoURL,
    });
    alert("Profile updated!");
    navigate("/profile");
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto", padding: 20 }}>
      <h2>Edit Profile</h2>
      <form onSubmit={handleSave}>
        <input
          type="text"
          placeholder="Name"
          value={profile.name || ""}
          onChange={e => setProfile({ ...profile, name: e.target.value })}
        />
        <input
          type="text"
          placeholder="Username"
          value={profile.username || ""}
          onChange={e => setProfile({ ...profile, username: e.target.value })}
        />
        <input
          type="text"
          placeholder="Bio"
          value={profile.bio || ""}
          onChange={e => setProfile({ ...profile, bio: e.target.value })}
        />
        <input
          type="text"
          placeholder="Mood"
          value={profile.mood || ""}
          onChange={e => setProfile({ ...profile, mood: e.target.value })}
        />
        <input type="file" accept="image/*" onChange={handlePhotoChange} />
        {preview && <img src={preview} alt="Preview" style={{ width: "100%", margin: "8px 0" }} />}
        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
}

export default EditProfile;