import React, { useState, useEffect } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import EditUserModal from "./components/EditUserModal";
import "./index.css";

const App = () => {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  // Fetch initial users
  useEffect(() => {
    const fetchUsers = async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await res.json();
      setUsers(data.slice(0, 5)); // Take only first 5
    };
    fetchUsers();
  }, []);

  const addUser = (user) => setUsers((prev) => [...prev, user]);

  const editUser = (user) => {
    setEditingUser(user);
    setModalOpen(true);
  };

  const updateUser = (updatedUser) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === updatedUser.id ? updatedUser : u))
    );
  };

  const deleteUser = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers((prev) => prev.filter((u) => u.id !== id));
    }
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
         User Management System
      </h1>

      <UserForm addUser={addUser} />
      <UserList users={users} editUser={editUser} deleteUser={deleteUser} />
      <EditUserModal
        isOpen={isModalOpen}
        user={editingUser}
        updateUser={updateUser}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
};

export default App;
