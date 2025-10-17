import ProfileHeader from "../components/ProfileHeader";
import Feed from "../components/Feed";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Profile() {
  const { user } = useContext(AuthContext);
  const [posts] = useState([{ id: "p1", author: user, content: "My first post!", createdAt: Date.now(), likes: [], comments: [] }]);

  if (!user) return <div>Not logged in</div>;

  return (
    <div className="grid grid-cols-3 gap-6">
      <div className="col-span-2">
        <ProfileHeader user={user} />
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-3">Posts</h3>
          <Feed posts={posts} />
        </div>
      </div>

      <aside className="col-span-1">
        <div className="bg-white rounded shadow p-4">
          <h3 className="font-semibold">Friends</h3>
          <ul className="mt-2 space-y-2">
            <li className="flex items-center gap-2">
              <img src="/src/assets/user.png" className="w-8 h-8 rounded-full" alt="f" /> <span>Amit</span>
            </li>
            <li className="flex items-center gap-2">
              <img src="/src/assets/user.png" className="w-8 h-8 rounded-full" alt="f" /> <span>Sneha</span>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
