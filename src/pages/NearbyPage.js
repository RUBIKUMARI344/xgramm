import React, { useState, useEffect } from "react";
import { GeoFirestore } from "geofirestore";
import { db } from "../firebase";
import InfiniteScroll from "react-infinite-scroll-component";

const PAGE_SIZE = 10;

function NearbyPage() {
  const [location, setLocation] = useState(null);
  const [posts, setPosts] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [lastDoc, setLastDoc] = useState(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
      },
      () => alert("Location permission required for Nearby Posts"),
      { enableHighAccuracy: true }
    );
  }, []);

  const fetchNearbyPosts = async () => {
    if (!location) return;
    const geofirestore = new GeoFirestore(db);
    const geocollection = geofirestore.collection("posts");
    let query = geocollection.near({
      center: new window.firebase.firestore.GeoPoint(location.lat, location.lng),
      radius: 10 // km
    });
    if (lastDoc) query = query.startAfter(lastDoc);

    const snapshot = await query.limit(PAGE_SIZE).get();
    const newPosts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setPosts(prev => [...prev, ...newPosts]);
    setLastDoc(snapshot.docs[snapshot.docs.length - 1]);
    setHasMore(snapshot.docs.length === PAGE_SIZE);
  };

  return (
    <div>
      <h2>Nearby Posts</h2>
      {!location ? (
        <div>Getting location...</div>
      ) : (
        <InfiniteScroll
          dataLength={posts.length}
          next={fetchNearbyPosts}
          hasMore={hasMore}
          loader={<h4>Loading...</h4>}
        >
          {posts.map(post => (
            <div key={post.id} style={{ margin: 16, padding: 8, border: "1px solid #eee", borderRadius: 8 }}>
              <img src={post.imageUrl} alt="Post" style={{ width: "100%", borderRadius: 8 }} />
              <p><b>{post.caption}</b></p>
              <p>Distance: {/* calculate and show distance from user location */}</p>
              {/* Other details like Mood, Coins, Direction */}
            </div>
          ))}
        </InfiniteScroll>
      )}
    </div>
  );
}

export default NearbyPage;