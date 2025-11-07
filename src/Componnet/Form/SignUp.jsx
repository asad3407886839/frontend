// import React, { useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
// import { FaEnvelope, FaLock } from 'react-icons/fa';

// const SignUp = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [message, setMessage] = useState('');
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await axios.post('http://localhost:5000/api/signin', { email, password });
//       const { token } = response.data;

//       // Store token in local storage
//       localStorage.setItem('token', token);

//       // Navigate to UserPage
//       navigate('/user');
//     } catch (error) {
//       setMessage(error.response ? error.response.data.message : 'An error occurred');
//     }
//   };

//   return (
//     <div className="max-w-md p-6 mx-auto ">
//       <h2 className="mb-6 text-2xl font-bold text-center">Sign In</h2>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div className="relative">
//           <input
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//             className="w-full px-4 py-2 pl-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//             placeholder="Email"
//           />
//           <FaEnvelope className="absolute text-gray-400 left-3 top-3" />
//         </div>
//         <div className="relative">
//           <input
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             className="w-full px-4 py-2 pl-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//             placeholder="Password"
//           />
//           <FaLock className="absolute text-gray-400 left-3 top-3" />
//         </div>
//         <button
//           type="submit"
//           className="w-full py-2 text-white transition-opacity duration-300 rounded-md bg-gradient-to-r from-yellow-300 to-yellow-600 hover:opacity-90"
//         >
//           Sign In
//         </button>
//       </form>
//       {message && <p className="mt-4 text-center text-red-500">{message}</p>}
//     </div>
//   );
// };

// export default SignUp;


import React, { useState } from 'react';
import axios from 'axios';
import { FaEnvelope, FaLock, FaFacebookF, FaGoogle } from 'react-icons/fa';
import { AiOutlineEye, AiFillEye } from 'react-icons/ai';
import { AiOutlineUser } from 'react-icons/ai';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const SignUp = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const response = await axios.post('http://localhost:5000/api/signin', { email, password });
            const { token } = response.data;

            localStorage.setItem('token', token);
            navigate('/user'); // Redirect to UserPage after successful sign-up
        } catch (error) {
            setError(error.response ? error.response.data.message : 'An error occurred');
            toast.error(error.response ? error.response.data.message : 'An error occurred');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center pt-10 pb-10 bg-gray-100">
      <div className=" sm:w-full w-[60%]">
      <div className="max-w-md mx-auto overflow-hidden bg-white rounded-lg shadow-2xl">
                    <div className="py-6 text-center text-white bg-gradient-to-r from-yellow-300 to-yellow-600">
                        
                        <h1 className="text-3xl font-bold">User Login</h1>
                        <p className="mt-2">Please enter your credentials</p>
                        </div>
                        <div className="flex items-center justify-center ">
      <button className="flex items-center justify-center mt-6">
        <AiOutlineUser className='p-2 text-black bg-yellow-500 border rounded-lg shadow-2xl' size={64} />
      </button>
    </div>
                    <div className="p-8">
                        <form className="space-y-4" onSubmit={handleSubmit}>
                            <div className="relative">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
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
                                    className="absolute text-lg text-gray-400 right-3 top-3"
                                >
                                    {showPassword ? <AiFillEye /> : <AiOutlineEye />}
                                </button>
                            </div>
                            <button
                                type="submit"
                                disabled={loading}
                                className={`w-full py-2 text-white transition-opacity duration-300 transform rounded-md bg-gradient-to-r from-yellow-300 to-yellow-600 hover:opacity-90 hover:scale-105 ${loading ? 'bg-gray-500 cursor-not-allowed' : ''}`}
                            >
                                {loading ? 'User Login...' : 'User Login'}
                            </button>
                        </form>
                        {error && <p className="mt-4 text-center text-red-500">{error}</p>}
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

export default SignUp;

