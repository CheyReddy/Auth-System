import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import "./FetchUsers.css";
import { registerUser } from "../../service/UserService";
import { toast } from "react-toastify";
import { deleteUser } from "../../service/UserService";
import { FaTrash } from 'react-icons/fa'

type UserForm = {
  username: string;
  email: string;
  password: string;
  role: "USER" | "ADMIN";
};

type User = {
  userId: string;
  username: string;
  email: string;
  role: string;
  createdAt: string;
  updatedAt: string;
};

const FetchUsers = () => {
  const { register, handleSubmit, reset } = useForm<UserForm>();
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");

  // 🔹 Fetch all users
  const fetchUsers = async () => {
    const res = await axios.get<User[]>("http://localhost:8080/api/admin/users", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    });
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 🔹 Create user
  const onSubmit = async (data: UserForm) => {
    await registerUser(data);
    reset();
    fetchUsers();
    toast.success("Account Created..!")
  };

  const handleDelete = async (userId: string) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await deleteUser(userId);
      setUsers(prev => prev.filter(user => user.userId !== userId));
      toast.success("User Deleted Successfully..!")
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete user");
    }
  };


  // 🔹 Filter logic
  const filteredUsers = users.filter(user =>
    user.username.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fetch-users-container">

      {/* LEFT SECTION */}
      <div className="left-panel">
        <h2>Create User</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="user-form">
          <input
            type="text"
            placeholder="Username"
            {...register("username", { required: true })}
          />

          <input
            type="email"
            placeholder="Email"
            {...register("email", { required: true })}
          />

          <input
            type="password"
            placeholder="Password"
            {...register("password", { required: true })}
          />

          <select {...register("role", { required: true })}>
            <option value="">Select Role</option>
            <option value="ROLE_USER">User</option>
            <option value="ROLE_ADMIN">Admin</option>
          </select>

          <button type="submit">Create User</button>
        </form>
      </div>

      {/* RIGHT SECTION */}
      <div className="right-panel">
        <h2>Users</h2>

        <input
          type="text"
          placeholder="Search by username..."
          className="search-bar"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="user-list">
          {filteredUsers.length === 0 ? (
            <p className="empty">No users found</p>
          ) : (
            filteredUsers.map(user => (
              <div className="user-card" key={user.userId}>
                <div className="user-info">
                  <p><b>Username:</b> {user.username}</p>
                  <p><b>Email:</b> <span className="user-email">{user.email}</span></p>
                  <p><b>Role:</b> {user.role}</p>
                  <p><b>Created:</b> {new Date(user.createdAt).toLocaleString()}</p>
                </div>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(user.userId)}
                >
                  <FaTrash />
                </button>
              </div>
            ))
          )}
        </div>

      </div>

    </div>
  );
};

export default FetchUsers;
