import { useEffect, useState } from "react";
import { FixedSizeList as List } from "react-window";
import { api } from "./api/axios";

/* 🔹 Row component (MUST be outside App) */
const Row = ({ index, style, data }) => {
  const post = data[index];

  if (!post) return null;

  return (
    <div style={style} className="p-2">
      <div className="bg-gray-800 p-4 rounded-lg shadow">
        <h2 className="font-semibold text-lg">{post.title}</h2>
        <p className="text-gray-300">{post.body}</p>
      </div>
    </div>
  );
};

export default function App() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    api.get("/posts")
      .then((res) => setPosts(res.data))
      .catch((err) => console.error("API error:", err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-6">
        Virtualized Social Feed 🚀
      </h1>

      {posts.length === 0 ? (
        <p className="text-gray-400">Loading posts...</p>
      ) : (
        <List
          height={600}
          itemCount={posts.length}
          itemSize={140}
          width="100%"
          itemData={posts}
        >
          {Row}
        </List>
      )}
    </div>
  );
}