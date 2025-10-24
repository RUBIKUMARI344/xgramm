import React, { useState } from "react";
import axios from "axios";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

function CreatePost({ user }) {
  const [caption, setCaption] = useState("");
  const [mood, setMood] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  // Handle image select
  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
    setPreview(URL.createObjectURL(e.target.files[0]));
  };

  // Handle post submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    let imageUrl = "";

    // Upload image to Cloudinary
    if (image) {
      const formData = new FormData();
      formData.append("file", image);
      formData.append("upload_preset", "infite"); // Cloudinary upload preset

      // YOUR_CLOUD_NAME — Cloudinary Dashboard से मिलेगा
      const cloudName = "druv4alro";
      const url = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;

      try {
        // Agar Cloudinary API ko token chahiye to yahan header add karein
        // const yourToken = "YAHAN_APNA_TOKEN_DALEIN";
        // const res = await axios.post(url, formData, {
        //   headers: {
        //     Authorization: `Bearer ${yourToken}`
        //   }
        // });

        // Cloudinary ko usually public upload preset ke liye token nahi chahiye hota
        const res = await axios.post(url, formData);
        imageUrl = res.data.secure_url;
      } catch (err) {
        alert("Image upload failed!");
        setLoading(false);
        return;
      }
    }

    // Save post in Firestore
    await addDoc(collection(db, "posts"), {
      userId: user.uid,
      imageUrl,
      caption,
      mood,
      createdAt: serverTimestamp(),
      coinsEarned: 0,
      likes: [],
      comments: [],
      location: "",
      direction: "",
      views: 0,
      isPrivate: false,
      isScheduled: false,
      autoDelete: false,
      rewardStatus: "",
    });

    setLoading(false);
    setCaption("");
    setMood("");
    setImage(null);
    setPreview(null);
    alert("Post created!");
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto", padding: 20 }}>
      <h2>Create a New Post</h2>
      <form onSubmit={handleSubmit}>
        <input type="file" accept="image/*" onChange={handleImageChange} />
        {preview && <img src={preview} alt="Preview" style={{ width: "100%", margin: "8px 0" }} />}
        <input
          type="text"
          placeholder="Caption"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          style={{ width: "100%", padding: 8, margin: "8px 0" }}
        />
        <input
          type="text"
          placeholder="Mood (e.g. Happy)"
          value={mood}
          onChange={(e) => setMood(e.target.value)}
          style={{ width: "100%", padding: 8, margin: "8px 0" }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: 10,
            background: "#c13584",
            color: "#fff",
            border: "none",
            borderRadius: 4,
            fontWeight: "bold",
          }}
        >
          {loading ? "Posting..." : "Post"}
        </button>
      </form>
    </div>
  );
}

export default CreatePost;