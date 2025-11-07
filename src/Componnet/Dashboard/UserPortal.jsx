import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaEye, FaEyeSlash } from 'react-icons/fa'; 

const UserPortal = () => {
  const [form, setForm] = useState({ email: '', password: '', phone: '', profit: '', investment: '', date: '', projectName: '', name: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [users, setUsers] = useState([]);
  const [editingUserId, setEditingUserId] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false); // State for form visibility
  const [passwordVisible, setPasswordVisible] = useState(false); // State for password visibility

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/users');
        setUsers(response.data);
      } catch (err) {
        console.error('Error fetching users:', err);
      }
    };

    fetchUsers();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (editingUserId) {
        const response = await axios.put(`http://localhost:5000/api/users/${editingUserId}`, form);
        setSuccess(response.data.message);
      } else {
        const response = await axios.post('http://localhost:5000/api/signup', form);
        setSuccess(response.data.message);
      }

      setForm({ email: '', password: '', phone: '', profit: '', investment: '', date: '', projectName: '', name: '' });
      setEditingUserId(null);
      setIsFormOpen(false); // Close the form after submission

      const fetchUsers = async () => {
        try {
          const response = await axios.get('http://localhost:5000/api/users');
          setUsers(response.data);
        } catch (err) {
          console.error('Error fetching users:', err);
        }
      };

      fetchUsers();
    } catch (error) {
      if (error.response) {
        setError(error.response.data.message || 'An error occurred. Please try again.');
      } else if (error.request) {
        setError('No response received from the server.');
      } else {
        setError('An error occurred. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (user) => {
    setForm(user);
    setEditingUserId(user._id);
    setIsFormOpen(true); // Open the form when editing
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await axios.delete(`http://localhost:5000/api/users/${id}`);
        setSuccess('User deleted successfully!');
        const fetchUsers = async () => {
          try {
            const response = await axios.get('http://localhost:5000/api/users');
            setUsers(response.data);
          } catch (err) {
            console.error('Error fetching users:', err);
          }
        };

        fetchUsers();
      } catch (error) {
        setError('An error occurred while deleting the user.');
        console.error('Error deleting user:', error);
      }
    }
  };

  const toggleForm = () => {
    setIsFormOpen(!isFormOpen);
  };

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  return (
    <div className="container p-6 mx-auto space-y-6">
      {/* Button to toggle form visibility */}
      <button 
        onClick={toggleForm} 
        className="w-full p-3 font-semibold text-white transition duration-200 bg-yellow-500 rounded-lg hover:bg-yellow-600 focus:outline-none"
      >
        {isFormOpen ? 'Close Form' : 'Open Form'}
      </button>

      {isFormOpen && (
        <div className="p-8 space-y-6 rounded-lg shadow-2xl">
          <h2 className="text-2xl font-bold text-gray-800">{editingUserId ? 'Edit User' : 'Sign Up'}</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Form fields */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:border-indigo-500"
                placeholder="Enter your name"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:border-indigo-500"
                placeholder="Enter your email"
              />
            </div>

            <div className="relative space-y-2">
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input
                type={passwordVisible ? 'text' : 'password'}
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:border-indigo-500"
                placeholder="Enter your password"
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-500 top-5"
              >
                {passwordVisible ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Phone</label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:border-indigo-500"
                placeholder="Enter your phone number"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Investment</label>
              <input
                type="number"
                name="investment"
                value={form.investment}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:border-indigo-500"
                placeholder="Enter your investment amount"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Profit</label>
              <input
                type="number"
                name="profit"
                value={form.profit}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:border-indigo-500"
                placeholder="Enter your profit amount"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Date</label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Project Name</label>
              <input
                type="text"
                name="projectName"
                value={form.projectName}
                onChange={handleChange}
                required
                className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:border-indigo-500"
                placeholder="Enter your project name"
              />
            </div>

            <div className="col-span-1 md:col-span-2">
              <button
                type="submit"
                disabled={loading}
                className={`w-full p-3 text-white font-semibold rounded-lg transition duration-200 focus:outline-none ${loading ? 'bg-gray-500 cursor-not-allowed' : 'bg-yellow-500 hover:bg-yellow-600'}`}
              >
                {loading ? 'Submitting...' : editingUserId ? 'Update' : 'Add User'}
              </button>
            </div>
          </form>
          {error && <div className="text-red-500">{error}</div>}
          {success && <div className="text-green-500">{success}</div>}
        </div>
      )}

<div className="">
        <h3 className="text-xl font-bold text-gray-800">User List</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-300">
            <thead>
              <tr className='bg-yellow-500'>
                <th className="px-4 py-2 border">Name</th>
                <th className="px-4 py-2 border">Email</th>
                <th className="px-4 py-2 border">Phone</th>
                <th className="px-4 py-2 border">Investment</th>
                <th className="px-4 py-2 border">Profit</th>
                <th className="px-4 py-2 border">Date</th>
                <th className="px-4 py-2 border">Project Name</th>
                <th className="px-4 py-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td className="px-4 py-2 border">{user.name}</td>
                  <td className="px-4 py-2 border">{user.email}</td>
                  <td className="px-4 py-2 border">{user.phone}</td>
                  <td className="px-4 py-2 border">{user.investment}</td>
                  <td className="px-4 py-2 border">{user.profit}</td>
                  <td className="px-4 py-2 border">{user.date}</td>
                  <td className="px-4 py-2 border">{user.projectName}</td>
                  <td className="flex px-4 py-2 space-x-2 border">
                    <button
                      onClick={() => handleEdit(user)}
                      className="px-3 py-1 text-white bg-yellow-500 rounded hover:bg-yellow-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(user._id)}
                      className="px-3 py-1 text-white bg-red-500 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserPortal;