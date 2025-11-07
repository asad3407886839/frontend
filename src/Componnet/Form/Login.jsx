import React, { useState } from 'react';
import axios from 'axios';
import { FaEnvelope, FaLock, FaFacebookF, FaGoogle } from 'react-icons/fa';
import { AiOutlineEye, AiFillEye } from 'react-icons/ai';
import { RiAdminFill } from "react-icons/ri";
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await axios.post('http://localhost:5000/login', {
        username,
        password,
      });
      localStorage.setItem('token', response.data.token);
      navigate('/Dashboard'); // Redirect to Dashboard after successful login
    } catch (err) {
      setError(err.response?.data?.message || 'Error signing in');
      toast.error(err.response?.data?.message || 'Error signing in');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center  pt-10 pb-10 bg-gray-100">
      <div className=" sm:w-full w-[60%]">
        <div className="max-w-md mx-auto overflow-hidden bg-white rounded-lg shadow-2xl">
          <div className="py-6 text-center text-white bg-gradient-to-r from-yellow-300 to-yellow-600">
            <h1 className="text-3xl font-bold">Admin Login</h1>
            <p className="mt-2">Please enter your credentials</p>
          </div>
          
          <div className="flex items-center justify-center ">
      <button className="flex items-center justify-center mt-6">
        <RiAdminFill  className='p-2 text-black bg-yellow-500 border rounded-lg shadow-2xl ' size={64} />
      </button>
    </div>

          <div className="p-8">
            <form className="space-y-4" onSubmit={handleLogin}>
              <div className="relative">
                <input
                  type="email"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-2 pl-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Email"
                  required
                />
                <FaEnvelope className="absolute text-gray-400 left-3 top-3" />
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 pl-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Password"
                  required
                />
                <FaLock className="absolute text-gray-400 left-3 top-3" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute text-gray-400 right-3 top-3"
                >
                  {showPassword ? <AiFillEye /> : <AiOutlineEye />}
                </button>
              </div>
              <button
                type="submit"
                disabled={loading}
                className={`w-full py-2 text-white transition-opacity duration-300 transform rounded-md bg-gradient-to-r from-yellow-300 to-yellow-600 hover:opacity-90 hover:scale-105 ${loading ? 'bg-gray-500 cursor-not-allowed' : ''}`}
              >
                {loading ? 'Admin LogIn...' : 'Admin Login'}
              </button>
            </form>
            {error && <p className="mt-4 text-sm text-red-500">{error}</p>}
            <div className="mt-6">
              <p className="mb-4 text-center text-gray-600">Or continue with</p>
              <div className="flex justify-center space-x-4">
              <button className="flex items-center px-4 py-2 text-white transition-colors duration-300 rounded-md bg-gradient-to-r from-yellow-300 to-yellow-600 hover:opacity-90">
              <FaFacebookF className="mr-2" /> Facebook
                </button>
                <button className="flex items-center px-4 py-2 text-white transition-colors duration-300 rounded-md bg-gradient-to-r from-yellow-300 to-yellow-600 hover:opacity-90">
                  <FaGoogle className="mr-2" /> Google
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Login;
