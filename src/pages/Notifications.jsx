export default function Notifications() {
  const notifs = [
    { id: 1, text: "Amit liked your post", time: "1h" },
    { id: 2, text: "Sonia commented on your photo", time: "3h" },
  ];
  return (
    <div className="bg-white rounded shadow p-4">
      <h2 className="font-bold mb-3">Notifications</h2>
      <ul className="space-y-2">
        {notifs.map((n) => (
          <li key={n.id} className="p-2 border rounded">
            {n.text} <div className="text-xs text-gray-500">{n.time}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
