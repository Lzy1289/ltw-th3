import React, { useState } from "react";
import UserList from "./components/UserList";
import UserDetail from "./components/UserDetail";
import UserPhotos from "./components/UserPhotos";

export default function App() {
  const [selectedUser, setSelectedUser] = useState(null);
  return (
    <div id="app-root">
      <aside id="sidebar">
        <h2>Users</h2>
        <UserList onSelect={setSelectedUser} />
      </aside>
      <main id="main">
        <UserDetail userId={selectedUser} />
        <UserPhotos userId={selectedUser} />
      </main>
    </div>
  );
}
