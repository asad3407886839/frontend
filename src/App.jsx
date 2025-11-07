import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './Componnet/Navbar/Navbar';
import LandinPage from './Componnet/LandingPages/LandinPage';
import Footer from './Componnet/Footer/Footer';
import OurStory from './Componnet/Pages/Story/OutStory';
import Pricing from './Componnet/Pages/Pricing/Pricing';
import Projects from './Componnet/Pages/Pro/Projects';
import ContactUs from './Componnet/Pages/Contact/ContactUs';
import Login from './Componnet/Form/Login';
import Social from './Componnet/LandingPages/Projects/Social';
import Loja from './Componnet/LandingPages/Projects/Loja';
import Goloritu from './Componnet/LandingPages/Projects/Goloritu';
import Elisha from './Componnet/LandingPages/Projects/Elisha';
import Dk from './Componnet/LandingPages/Projects/Dk';
import DkTech from './Componnet/LandingPages/Projects/DkTech';
import Dashboard from './Componnet/Dashboard/Dashboard';
import User from './Componnet/Dashboard/User'
import Error from './Componnet/Pages/Error';
import SignUp from './Componnet/Form/SignUp';


import { AuthProvider } from './AuthContext';
import ProtectedRoute from './ProtectedRoute';
import Plain from './Componnet/Form/Plain';
import P from './Componnet/Pages/Story/P';

const App = () => {
  const location = useLocation(); // Hook to get the current location
  
  return (
        <AuthProvider>

      {/* Conditionally render Navbar based on the current route */}
      {location.pathname !== '/Dashboard' && <Navbar />}
      
      <Routes>
        <Route path='/' element={<LandinPage />} />
        <Route path='our-story' element={<OurStory />} />
        <Route path='pricing' element={<Pricing />} />
        <Route path='projects' element={<Projects />} />
        <Route path='contact' element={<ContactUs />} />
        <Route path='login' element={<Login />} />
        <Route path='signup' element={<SignUp />} /> 
        <Route path='social-swiril' element={<Social />} />
        <Route path='Loja' element={<Loja />} />
        <Route path='Gotrolly' element={<Goloritu />} />
        <Route path='Elisha' element={<Elisha />} />
        <Route path='Dk' element={<Dk />} />
        <Route path='DKTech' element={<DkTech />} />
        <Route path='plan' element={<P/>} />
        {/* <Route path='Dashboard' element={<Dashboard />} /> */}
        {/* <Route path='/User' element={<User />} /> */}
        <Route element={<ProtectedRoute />}>
            <Route path="/Dashboard" element={<Dashboard />} />
          </Route>
          <Route element={<ProtectedRoute />}>
            <Route path="/User" element={<User />} />
          </Route>
          <Route path="*" element={<Error />} />

          
      </Routes>
      
      <Footer />
    </AuthProvider>
  );
};

const AppWrapper = () => (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

export default AppWrapper;





// import React, { useState, useEffect } from 'react';

// const App = () => {
//   const [input, setInput] = useState('');
//   const [result, setResult] = useState('');

//   // Handling keyboard input
//   useEffect(() => {
//     const handleKeyDown = (event) => {
//       const { key } = event;
//       if (/[0-9+\-*/.]/.test(key)) {
//         setInput((prevInput) => prevInput + key);
//       } else if (key === 'Enter') {
//         calculateResult();
//       } else if (key === 'Backspace') {
//         setInput((prevInput) => prevInput.slice(0, -1));
//       } else if (key === 'Escape') {
//         clearInput();
//       }
//     };

//     window.addEventListener('keydown', handleKeyDown);
//     return () => window.removeEventListener('keydown', handleKeyDown);
//   }, []);

//   const handleClick = (value) => {
//     setInput(input + value);
//   };

//   const clearInput = () => {
//     setInput('');
//     setResult('');
//   };

//   const calculateResult = () => {
//     try {
//       const res = eval(input); // Using eval for simplicity, in production use math libraries
//       setResult(res);
//     } catch (error) {
//       setResult('Error');
//     }
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-500 via-pink-500 to-red-500">
//       <div className="p-6 bg-white shadow-2xl rounded-2xl w-80">
//         {/* Display for Input and Result */}
//         <div className="p-4 mb-4 bg-gray-100 rounded-lg shadow-inner">
//           <div className="mb-2 text-sm italic text-right text-gray-600">
//             {input || '0'}
//           </div>
//           <div className="text-3xl font-bold text-right text-gray-800">
//             {result || '0'}
//           </div>
//         </div>
        
//         <div className="grid grid-cols-4 gap-3">
//           {/* Calculator Buttons */}
//           <button
//             onClick={clearInput}
//             className="col-span-2 p-4 text-white transition-all duration-300 transform rounded-lg shadow-md bg-gradient-to-r from-red-500 to-pink-500 hover:shadow-lg hover:scale-105"
//           >
//             AC
//           </button>
//           <button
//             onClick={() => handleClick('/')}
//             className="p-4 text-white transition-all duration-300 transform rounded-lg shadow-md bg-gradient-to-r from-blue-400 to-blue-600 hover:shadow-lg hover:scale-105"
//           >
//             /
//           </button>
//           <button
//             onClick={() => handleClick('*')}
//             className="p-4 text-white transition-all duration-300 transform rounded-lg shadow-md bg-gradient-to-r from-blue-400 to-blue-600 hover:shadow-lg hover:scale-105"
//           >
//             *
//           </button>

//           <button
//             onClick={() => handleClick('7')}
//             className="p-4 text-gray-800 bg-gray-100 rounded-lg shadow-md hover:bg-gray-200"
//           >
//             7
//           </button>
//           <button
//             onClick={() => handleClick('8')}
//             className="p-4 text-gray-800 bg-gray-100 rounded-lg shadow-md hover:bg-gray-200"
//           >
//             8
//           </button>
//           <button
//             onClick={() => handleClick('9')}
//             className="p-4 text-gray-800 bg-gray-100 rounded-lg shadow-md hover:bg-gray-200"
//           >
//             9
//           </button>
//           <button
//             onClick={() => handleClick('-')}
//             className="p-4 text-white transition-all duration-300 transform rounded-lg shadow-md bg-gradient-to-r from-blue-400 to-blue-600 hover:shadow-lg hover:scale-105"
//           >
//             -
//           </button>

//           <button
//             onClick={() => handleClick('4')}
//             className="p-4 text-gray-800 bg-gray-100 rounded-lg shadow-md hover:bg-gray-200"
//           >
//             4
//           </button>
//           <button
//             onClick={() => handleClick('5')}
//             className="p-4 text-gray-800 bg-gray-100 rounded-lg shadow-md hover:bg-gray-200"
//           >
//             5
//           </button>
//           <button
//             onClick={() => handleClick('6')}
//             className="p-4 text-gray-800 bg-gray-100 rounded-lg shadow-md hover:bg-gray-200"
//           >
//             6
//           </button>
//           <button
//             onClick={() => handleClick('+')}
//             className="p-4 text-white transition-all duration-300 transform rounded-lg shadow-md bg-gradient-to-r from-blue-400 to-blue-600 hover:shadow-lg hover:scale-105"
//           >
//             +
//           </button>

//           <button
//             onClick={() => handleClick('1')}
//             className="p-4 text-gray-800 bg-gray-100 rounded-lg shadow-md hover:bg-gray-200"
//           >
//             1
//           </button>
//           <button
//             onClick={() => handleClick('2')}
//             className="p-4 text-gray-800 bg-gray-100 rounded-lg shadow-md hover:bg-gray-200"
//           >
//             2
//           </button>
//           <button
//             onClick={() => handleClick('3')}
//             className="p-4 text-gray-800 bg-gray-100 rounded-lg shadow-md hover:bg-gray-200"
//           >
//             3
//           </button>
//           <button
//             onClick={calculateResult}
//             className="row-span-2 p-4 text-white transition-all duration-300 transform rounded-lg shadow-md bg-gradient-to-r from-green-400 to-green-600 hover:shadow-lg hover:scale-105"
//           >
//             =
//           </button>

//           <button
//             onClick={() => handleClick('0')}
//             className="col-span-2 p-4 text-gray-800 bg-gray-100 rounded-lg shadow-md hover:bg-gray-200"
//           >
//             0
//           </button>
//           <button
//             onClick={() => handleClick('.')}
//             className="p-4 text-gray-800 bg-gray-100 rounded-lg shadow-md hover:bg-gray-200"
//           >
//             .
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default App;




