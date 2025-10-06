import React, { useState } from "react";

const UserForm = ({ addUser }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) return alert("Name and Email are required!");

    const newUser = {
      id: Date.now(),
      name,
      email,
      phone,
    };

    addUser(newUser);
    setName("");
    setEmail("");
    setPhone("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6 max-w-md mx-auto"
    >
      <h2 className="text-2xl font-bold mb-4 text-center">Add New User</h2>

      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full p-2 mb-3 border rounded-md dark:bg-gray-700"
      />
      <input
        type="email"
        placeholder="Email Address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full p-2 mb-3 border rounded-md dark:bg-gray-700"
      />
      <input
        type="text"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="w-full p-2 mb-3 border rounded-md dark:bg-gray-700"
      />

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md transition-colors"
      >
        Add User
      </button>
    </form>
  );
};

export default UserForm;
