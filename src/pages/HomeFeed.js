import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, query, orderBy, limit, getDocs, startAfter } from "firebase/firestore";
import InfiniteScroll from "react-infinite-scroll-component";

const PAGE_SIZE = 10;

function HomeFeed() {
  const [posts, setPosts] = useState([]);
  const [lastDoc, setLastDoc] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  // Initial load
  useEffect(() => {
    loadPosts();
    // eslint-disable-next-line
  }, []);

  const loadPosts = async () => {
    let q = query(
      collection(db, "posts"),
      orderBy("createdAt", "desc"),
      limit(PAGE_SIZE)
    );
    // If loading next page, start after last doc
    if (lastDoc) {
      q = query(
        collection(db, "posts"),
        orderBy("createdAt", "desc"),
        startAfter(lastDoc),
        limit(PAGE_SIZE)
      );
    }
    const snapshot = await getDocs(q);
    const newPosts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

    setPosts(prev => [...prev, ...newPosts]);
    setLastDoc(snapshot.docs[snapshot.docs.length - 1]);
    setHasMore(snapshot.docs.length === PAGE_SIZE);
  };

  return (
    <div>
      <h2>Home Feed</h2>
      <InfiniteScroll
        dataLength={posts.length}
        next={loadPosts}
        hasMore={hasMore}
        loader={<h4>Loading...</h4>}
      >
        {posts.map(post => (
          <div key={post.id} style={{ margin: 16, padding: 8, border: "1px solid #eee", borderRadius: 8 }}>
            <img src={post.imageUrl} alt="Post" style={{ width: "100%", borderRadius: 8 }} />
            <p><b>{post.caption}</b></p>
            <p>Mood: {post.mood}</p>
            {/* Add Likes, Comments, Coins, etc. */}
          </div>
        ))}
      </InfiniteScroll>
    </div>
  );
}

export default HomeFeed;