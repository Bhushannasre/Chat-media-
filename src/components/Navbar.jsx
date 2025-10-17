import { Link } from "react-router-dom";
import { useState, useContext } from "react";
import whatsapp from "../assets/whatsapp.png";
import home from "../assets/home.png";
import message from "../assets/message.png";
import notification from "../assets/notification.png";
import userIcon from "../assets/user.png";
import highfive from "../assets/highfive.png";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="w-full h-20 bg-white flex justify-between items-center px-6 shadow-sm">
      {/* Left */}
      <div className="flex items-center gap-3">
        <Link to="/" className="flex items-center gap-2">
          <img src={whatsapp} alt="logo" className="w-8 h-8" />
          <span className="font-bold text-blue-600 text-lg">Chat Media</span>
        </Link>
      </div>

      {/* Center */}
      <div className="flex items-center gap-8">
        <Link to="/" className="flex items-center gap-2 hover:text-blue-500">
          <img src={home} alt="home" className="w-5 h-5" />
          <span>Home</span>
        </Link>

        <Link to="/profile" className="flex items-center gap-2 hover:text-blue-500">
          <img src={userIcon} alt="profile" className="w-5 h-5" />
          <span>Profile</span>
        </Link>

        <Link to="/friends" className="flex items-center gap-2 hover:text-blue-500">
          <img src={highfive} alt="friends" className="w-5 h-5" />
          <span>Friends</span>
        </Link>

        <Link to="/messages" className="flex items-center gap-2 hover:text-blue-500">
          <img src={message} alt="messages" className="w-5 h-5" />
          <span>Messages</span>
        </Link>

        <Link to="/notifications" className="flex items-center gap-2 hover:text-blue-500">
          <img src={notification} alt="notifications" className="w-5 h-5" />
          <span>Notifications</span>
        </Link>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search users, posts, groups"
          className="border rounded px-3 py-1 w-64 focus:outline-none focus:ring-1"
        />
        <Link to="/admin" className="text-sm px-3 py-1 border rounded hover:bg-gray-100">
          Admin
        </Link>

        {user ? (
          <div className="flex items-center gap-2">
            <img src={user.avatar} alt="me" className="w-8 h-8 rounded-full" />
            <button onClick={logout} className="bg-red-500 text-white px-3 py-1 rounded">
              Logout
            </button>
          </div>
        ) : (
          <Link to="/login" className="px-3 py-1 border rounded">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
