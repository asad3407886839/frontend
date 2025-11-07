// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import Graph from '../../../src/Componnet/Dashboard/Graph';
// const User = () => {
//   const [userInfo, setUserInfo] = useState(null);
//   const [message, setMessage] = useState('');
//   const [loading, setLoading] = useState(true);

//   const getAccessToken = () => localStorage.getItem('accessToken');
//   const getRefreshToken = () => localStorage.getItem('refreshToken');

//   const setTokens = (accessToken, refreshToken) => {
//     localStorage.setItem('accessToken', accessToken);
//     localStorage.setItem('refreshToken', refreshToken);
//   };

//   const refreshAccessToken = async () => {
//     const refreshToken = getRefreshToken();
//     try {
//       const response = await axios.post('http://localhost:5000/api/user', { refreshToken });
//       const { accessToken } = response.data;
//       setTokens(accessToken, refreshToken); 
//       return accessToken;
//     } catch (error) {
//       console.error('Error refreshing access token:', error);
//       setMessage('Session expired. Please sign in again.');
//       return null;
//     }
//   };

//   const fetchUserInfo = async (accessToken) => {
//     try {
//       const response = await axios.get('http://localhost:5000/api/User', {
//         headers: { Authorization: `Bearer ${accessToken}` }
//       });
//       console.log('User Info Response:', response.data);  // Debug log
//       setUserInfo(response.data);
//     } catch (error) {
//       if (error.response && error.response.status === 401) {
//         const newAccessToken = await refreshAccessToken();
//         if (newAccessToken) {
//           await fetchUserInfo(newAccessToken);
//         }
//       } else {
//         setMessage(error.response ? error.response.data.message : 'An error occurred');
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     const token = getAccessToken();
//     console.log('Access Token:', token);  // Debug log
//     if (!token) {
//       setMessage('No token found, please sign in.');
//       setLoading(false);
//       return;
//     }

//     fetchUserInfo(token);
//   }, []);

//   if (loading) return <p>Loading...</p>;

//   return (
//     <div>
//       <h2>User Information</h2>
//       {message && <p>{message}</p>}
//       {userInfo && (
//         <div>
//           <p>Email: {userInfo.user.email}</p>
//           <p>Name: {userInfo.contact.name}</p>
//           <p>Phone: {userInfo.contact.phone}</p>
//           <p>Profit: {userInfo.contact.profit}</p>
//           <p>Investment: {userInfo.contact.investment}</p>
//           <p>Date: {userInfo.contact.date}</p>
//           <p>Project Name: {userInfo.contact.projectName}</p>
//         </div>
//       )}
//       <Graph/>
//     </div>
//   );
// };

// export default User;

import React, { useEffect, useState } from 'react';
import axios from 'axios';
 import Graph from '../../../src/Componnet/Dashboard/Graph';

const User = () => {
  const [userInfo, setUserInfo] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  // Get tokens from local storage
  const getAccessToken = () => localStorage.getItem('accessToken');
  const getRefreshToken = () => localStorage.getItem('refreshToken');

  // Set tokens in local storage
  const setTokens = (accessToken, refreshToken) => {
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
  };

  // Refresh the access token using the refresh token
  const refreshAccessToken = async () => {
    const refreshToken = getRefreshToken();
    if (!refreshToken) {
      setMessage('No refresh token found. Please sign in again.');
      return null;
    }
    
    try {
      const response = await axios.post('http://localhost:5000/api/refresh-token', { refreshToken });
      const { accessToken } = response.data;
      setTokens(accessToken, refreshToken); 
      return accessToken;
    } catch (error) {
      console.error('Error refreshing access token:', error);
      setMessage('Session expired. Please sign in again.');
      return null;
    }
  };

  // Fetch user info using the access token
  const fetchUserInfo = async (accessToken) => {
    try {
      const response = await axios.get('http://localhost:5000/api/user', {
        headers: { Authorization: `Bearer ${accessToken}` }
      });
      setUserInfo(response.data);
    } catch (error) {
      if (error.response && error.response.status === 401) {
        // If unauthorized, attempt to refresh the token
        const newAccessToken = await refreshAccessToken();
        if (newAccessToken) {
          await fetchUserInfo(newAccessToken);
        }
      } else {
        setMessage(error.response ? error.response.data.message : 'An error occurred');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = getAccessToken();
    if (!token) {
      setMessage('No token found, please sign in.');
      setLoading(false);
      return;
    }

    fetchUserInfo(token);
  }, []);

  // Show a loading state
  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2>User Information</h2>
      {message && <p>{message}</p>}
      {userInfo && (
        <div>
          <p>Email: {userInfo.user?.email}</p>
          <p>Name: {userInfo.contact?.name}</p>
          <p>Phone: {userInfo.contact?.phone}</p>
          <p>Profit: {userInfo.contact?.profit}</p>
          <p>Investment: {userInfo.contact?.investment}</p>
          <p>Date: {userInfo.contact?.date}</p>
          <p>Project Name: {userInfo.contact?.projectName}</p>
        </div>
      )}
      <Graph /> {/* Ensure the Graph component works as expected */}
    </div>
  );
};

export default User;

