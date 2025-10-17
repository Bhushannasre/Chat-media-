import { useState } from "react";

export default function PostCard({ post }) {
  const [likes, setLikes] = useState(post.likes || []);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState(post.comments || []);

  function toggleLike() {
    if (likes.includes("me")) setLikes(likes.filter((l) => l !== "me"));
    else setLikes([...likes, "me"]);
  }

  function addComment() {
    if (!commentText.trim()) return;
    const c = { id: Date.now().toString(), userId: "me", text: commentText };
    setComments([c, ...comments]);
    setCommentText("");
  }

  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="flex items-center gap-3 mb-3">
        <img src={post.author.avatar} alt="a" className="w-10 h-10 rounded-full" />
        <div>
          <div className="font-semibold">{post.author.name}</div>
          <div className="text-xs text-gray-500">{new Date(post.createdAt).toLocaleString()}</div>
        </div>
      </div>

      <div className="mb-3">{post.content}</div>
      {post.image && <img src={post.image} alt="post" className="w-full rounded mb-3" />}

      <div className="flex items-center gap-4 text-sm text-gray-600">
        <button onClick={toggleLike} className="flex items-center gap-2">
          👍 <span>{likes.length}</span>
        </button>
        <button onClick={() => setShowComments(!showComments)} className="flex items-center gap-2">
          💬 <span>{comments.length}</span>
        </button>
        <button className="flex items-center gap-2">↗ Share</button>
      </div>

      {showComments && (
        <div className="mt-3">
          <div className="flex gap-2">
            <input
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="flex-1 border rounded px-2 py-1"
              placeholder="Write a comment"
            />
            <button onClick={addComment} className="px-3 py-1 bg-blue-600 text-white rounded">
              Comment
            </button>
          </div>
          <div className="mt-3 space-y-2">
            {comments.map((c) => (
              <div key={c.id} className="text-sm">
                <strong>{c.userId}</strong> {c.text}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
