import { useState } from "react";
import AdminPanel from "../components/AdminPanel";

const sampleUsers = [
  { id: "u1", name: "Bhushan", email: "bhushan@example.com", avatar: "/src/assets/user.png" },
  { id: "u2", name: "Amit", email: "amit@example.com", avatar: "/src/assets/user.png" },
];
const samplePosts = [{ id: "p1", author: sampleUsers[0], content: "Hello" }, { id: "p2", author: sampleUsers[1], content: "Hi" }];

export default function AdminLogin() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [password, setPassword] = useState("");

  function submit(e) {
    e.preventDefault();
    if (password === "admin123") setIsAdmin(true);
    else alert("wrong password (hint: admin123)");
  }

  if (!isAdmin)
    return (
      <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
        <h2 className="text-xl font-bold mb-4">Admin Login</h2>
        <form onSubmit={submit} className="space-y-3">
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" className="w-full border rounded px-3 py-2" />
          <button className="w-full bg-blue-600 text-white px-3 py-2 rounded">Login</button>
        </form>
      </div>
    );
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Admin Panel</h2>
      <AdminPanel usersInit={sampleUsers} postsInit={samplePosts} />
    </div>
  );
}
