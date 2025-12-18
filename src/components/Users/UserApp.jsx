import React, { useState, useEffect } from "react";
import useLocalStorage from "../../hooks/useLocalStorage.jsx";
import "./user.css";

function UserApp() {
  const [users, setUsers] = useLocalStorage("users", []);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: ""
  });
  const [editingId, setEditingId] = useState(null);

  const API_URL = "https://jsonplaceholder.typicode.com/users";

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setUsers(
        data.slice(0, 5).map(user => ({
          id: user.id,
          name: user.name,
          email: user.email,
          role: "User"
        }))
      );
    } catch (error) {
      console.error("API Error:", error);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setUsers(
        users.map(user =>
          user.id === editingId ? { ...formData, id: editingId } : user
        )
      );
      setEditingId(null);
    } else {
      setUsers([...users, { ...formData, id: Date.now() }]);
    }

    setFormData({ name: "", email: "", role: "" });
  };

  const editUser = (user) => {
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role
    });
    setEditingId(user.id);
  };

  const deleteUser = (id) => {
    if (window.confirm("Delete this user?")) {
      setUsers(users.filter(user => user.id !== id));
    }
  };

  return (
    <div className="user-container">
      <h1>User Management</h1>
      <p>Day 14: Forms + Day 10: useEffect API</p>

      <form className="user-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
          />
        </div>

        <div className="form-group">
          <label>Role</label>
          <input
            value={formData.role}
            onChange={(e) =>
              setFormData({ ...formData, role: e.target.value })
            }
            placeholder="Admin / User"
          />
        </div>

        <button type="submit" className="btn-primary">
          {editingId ? "Update User" : "Add User"}
        </button>
      </form>

      <div className="user-list">
        {users.map(user => (
          <UserItem
            key={user.id}
            user={user}
            onEdit={editUser}
            onDelete={deleteUser}
          />
        ))}
      </div>
    </div>
  );
}


function UserItem({ user, onEdit, onDelete }) {
  return (
    <div className="user-item">
      <div><strong>{user.name}</strong></div>
      <div>{user.email}</div>
      <div>{user.role || "User"}</div>

      <button className="btn-edit" onClick={() => onEdit(user)}>
        Edit
      </button>
      <button className="btn-delete" onClick={() => onDelete(user.id)}>
        Delete
      </button>
    </div>
  );
}

export default UserApp;
