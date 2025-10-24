import React, { useEffect, useState } from "react";
import logo from "./logo.svg";
import "./App.css";
import { db, auth } from "./firebase";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import PhoneLogin from "./pages/PhoneLogin";
import CreatePost from "./pages/CreatePost";
import HomeFeed from "./pages/HomeFeed";
import NearbyPage from "./pages/NearbyPage";
import ProfilePage from "./pages/ProfilePage";
import EditProfile from "./pages/EditProfile";

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    console.log("Firebase DB:", db);
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsub();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeFeed />} />
        <Route path="/login" element={<PhoneLogin />} />
        <Route path="/create" element={<CreatePost user={currentUser} />} />
        <Route path="/nearby" element={<NearbyPage />} />
        <Route path="/profile" element={<ProfilePage user={currentUser} />} />
        <Route path="/edit-profile" element={<EditProfile user={currentUser} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;