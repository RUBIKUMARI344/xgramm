import { doc, setDoc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

export async function createUserProfile(user, extraData = {}) {
  const userRef = doc(db, "users", user.uid);
  const userSnap = await getDoc(userRef);

  if (!userSnap.exists()) {
    // Default profile structure
    const userData = {
      uid: user.uid,
      phone: user.phoneNumber,
      username: "", // Set during signup or generate
      name: "",
      photoURL: "",
      bio: "",
      coins: 100, // Default coins
      followers: [],
      following: [],
      postsCount: 0,
      storyCount: 0,
      level: "Bronze",
      lastLogin: new Date(),
      mood: "",
      links: [],
      ...extraData
    };
    await setDoc(userRef, userData);
  } else {
    // Update lastLogin
    await setDoc(userRef, { lastLogin: new Date() }, { merge: true });
  }
}