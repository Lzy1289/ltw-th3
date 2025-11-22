const { useState } = React;

function App() {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div id="app">
      <aside id="sidebar">
        <h2>Users</h2>
        <UserList onSelect={(id) => setSelectedUser(id)} />
      </aside>
      <main id="main">
        <UserDetail userId={selectedUser} />
        <UserPhotos userId={selectedUser} />
      </main>
    </div>
  );
}

const container = document.body;
const rootDiv = document.createElement("div");
container.appendChild(rootDiv);
const root = document.getElementById("root") || document.body;
ReactDOM.createRoot(root).render(React.createElement(App));
