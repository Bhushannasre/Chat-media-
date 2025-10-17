import Feed from "../components/Feed";
import { useState } from "react";

const sampleUsers = [
  { id: "u1", name: "Bhushan Nasre", avatar: "/src/assets/user.png" },
  { id: "u2", name: "Amit", avatar: "/src/assets/user.png" },
];

export default function Home() {
  const [posts, setPosts] = useState([
    { id: "p1", author: sampleUsers[0], content: "Hello world from Bhushan!", createdAt: Date.now(), likes: [], comments: [] },
    { id: "p2", author: sampleUsers[1], content: "Nice to meet everyone here.", createdAt: Date.now() - 1000 * 60 * 60, likes: [], comments: [] },
  ]);
  const [text, setText] = useState("");

  function createPost() {
    if (!text.trim()) return;
    const p = { id: Date.now().toString(), author: sampleUsers[0], content: text, createdAt: Date.now(), likes: [], comments: [] };
    setPosts([p, ...posts]);
    setText("");
  }

  return (
    <div className="grid grid-cols-3 gap-6">
      <div className="col-span-2">
        <div className="mb-6 h-40 bg-gradient-to-r from-blue-200 to-blue-400 rounded flex items-center justify-center">
          <h2 className="text-2xl font-bold">Featured posts / announcements</h2>
        </div>

        <div className="p-4 bg-white rounded shadow mb-6">
          <textarea value={text} onChange={(e) => setText(e.target.value)} className="w-full border p-2 rounded" placeholder="What's on your mind?" rows="3" />
          <div className="flex justify-end mt-2">
            <button onClick={createPost} className="px-4 py-2 bg-blue-600 text-white rounded">
              Post
            </button>
          </div>
        </div>

        <Feed posts={posts} />
      </div>

      <aside className="col-span-1">
        <div className="p-4 bg-white rounded shadow mb-4">
          <h3 className="font-semibold">Trending</h3>
          <ul className="mt-2 space-y-2">
            <li>#reactjs</li>
            <li>#tailwind</li>
            <li>#webdev</li>
          </ul>
        </div>

        <div className="p-4 bg-white rounded shadow">
          <h3 className="font-semibold">Suggestions</h3>
          <div className="mt-2 text-sm text-gray-600">Follow more people to see better posts.</div>
        </div>
      </aside>
    </div>
  );
}
