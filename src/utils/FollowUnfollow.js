import { doc, updateDoc, arrayUnion, arrayRemove, getDoc } from "firebase/firestore";
import { db } from "../firebase";

// Follow User
export async function followUser(currentUid, targetUid) {
  const currentUserRef = doc(db, "users", currentUid);
  const targetUserRef = doc(db, "users", targetUid);

  await updateDoc(currentUserRef, { following: arrayUnion(targetUid) });
  await updateDoc(targetUserRef, { followers: arrayUnion(currentUid) });
}

// Unfollow User
export async function unfollowUser(currentUid, targetUid) {
  const currentUserRef = doc(db, "users", currentUid);
  const targetUserRef = doc(db, "users", targetUid);

  await updateDoc(currentUserRef, { following: arrayRemove(targetUid) });
  await updateDoc(targetUserRef, { followers: arrayRemove(currentUid) });
}