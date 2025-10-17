export default function ProfileHeader({ user }) {
  return (
    <div className="bg-white rounded shadow p-4 mb-4 flex items-center gap-4">
      <img src={user.avatar} alt="me" className="w-20 h-20 rounded-full" />
      <div>
        <h2 className="text-xl font-bold">{user.name}</h2>
        <p className="text-gray-600">@{user.username}</p>
        <p className="mt-2 text-gray-700">{user.bio}</p>
      </div>
    </div>
  );
}
