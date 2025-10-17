import React, { useState } from 'react'

export default function AdminPanel({ usersInit, postsInit }){
  const [users, setUsers] = useState(usersInit)
  const [posts, setPosts] = useState(postsInit)

  function deleteUser(id){
    setUsers(users.filter(u => u.id !== id))
  }

  function deletePost(id){
    setPosts(posts.filter(p => p.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded shadow p-4">
        <h2 className="font-bold">Dashboard</h2>
        <div className="mt-3 grid grid-cols-3 gap-4">
          <div className="p-4 bg-gray-50 rounded">Users: <strong>{users.length}</strong></div>
          <div className="p-4 bg-gray-50 rounded">Posts: <strong>{posts.length}</strong></div>
          <div className="p-4 bg-gray-50 rounded">Active: <strong>{Math.max(1, Math.floor(posts.length/2))}</strong></div>
        </div>
      </div>

      <div className="bg-white rounded shadow p-4">
        <h3 className="font-semibold mb-2">Users</h3>
        <ul className="space-y-2">
          {users.map(u => (
            <li key={u.id} className="flex justify-between items-center p-2 border rounded">
              <div className="flex items-center gap-3">
                <img src={u.avatar} alt="a" className="w-8 h-8 rounded-full" />
                <div>
                  <div className="font-medium">{u.name}</div>
                  <div className="text-xs text-gray-500">{u.email}</div>
                </div>
              </div>
              <div>
                <button onClick={()=>deleteUser(u.id)} className="px-3 py-1 bg-red-500 text-white rounded">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white rounded shadow p-4">
        <h3 className="font-semibold mb-2">Posts</h3>
        <ul className="space-y-2">
          {posts.map(p => (
            <li key={p.id} className="flex justify-between items-center p-2 border rounded">
              <div>
                <div className="font-medium">{p.author.name}</div>
                <div className="text-xs text-gray-500">{p.content.slice(0,50)}</div>
              </div>
              <div>
                <button onClick={()=>deletePost(p.id)} className="px-3 py-1 bg-red-500 text-white rounded">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
