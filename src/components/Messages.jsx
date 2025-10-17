import { useState } from "react";

export default function Messages() {
  const [conversations, setConversations] = useState([
    { id: "c1", name: "Amit", last: "Hey!", messages: [{ id: 1, from: "Amit", text: "Hey" }] },
    {
      id: "c2",
      name: "Sonia",
      last: "See you soon.",
      messages: [{ id: 1, from: "Sonia", text: "See you soon." }],
    },
  ]);

  const [activeConvId, setActiveConvId] = useState(conversations[0]?.id || null);
  const [text, setText] = useState("");

  const active = conversations.find((c) => c.id === activeConvId) || conversations[0];

  function send() {
    if (!text.trim() || !active) return;
    const msg = { id: Date.now(), from: "me", text };
    const updated = {
      ...active,
      messages: [...active.messages, msg],
      last: text,
    };
    setConversations(conversations.map((c) => (c.id === active.id ? updated : c)));
    setText("");
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Messages</h2>
      <div className="flex gap-6">
        {/* Conversations List */}
        <div className="w-1/3 bg-white rounded shadow p-4">
          <ul className="space-y-2">
            {conversations.map((c) => (
              <li
                key={c.id}
                onClick={() => setActiveConvId(c.id)}
                className={`cursor-pointer p-2 rounded ${c.id === activeConvId ? "bg-gray-100" : "hover:bg-gray-50"}`}
              >
                <div className="font-medium">{c.name}</div>
                <div className="text-xs text-gray-500">{c.last}</div>
              </li>
            ))}
          </ul>
        </div>

        {/* Chat Window */}
        <div className="w-2/3 bg-white rounded shadow p-4 flex flex-col">
          <div className="h-96 border-b mb-4 overflow-y-auto p-2">
            {active?.messages.map((m) => (
              <div key={m.id} className={`mb-3 ${m.from === "me" ? "text-right" : "text-left"}`}>
                <div
                  className="inline-block p-2 rounded"
                  style={{ background: m.from === "me" ? "#dcfce7" : "#f1f5f9" }}
                >
                  <strong className="mr-2">{m.from}</strong>
                  <span>{m.text}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-2 mt-3">
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="flex-1 border rounded px-2 py-1"
              placeholder="Type a message"
            />
            <button onClick={send} className="px-4 py-1 bg-blue-600 text-white rounded">
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
