import PostCard from "./PostCard";

export default function Feed({ posts = [] }) {
  return (
    <div className="space-y-4">
      {posts.map((p) => (
        <PostCard key={p.id} post={p} />
      ))}
    </div>
  );
}
