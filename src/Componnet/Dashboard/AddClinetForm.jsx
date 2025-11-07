// sign upp form
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const SignInPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/signin', { email, password });
      const { token } = response.data;

      // Store token in local storage
      localStorage.setItem('token', token);

      // Navigate to UserPage
      navigate('/user');
    } catch (error) {
      setMessage(error.response ? error.response.data.message : 'An error occurred');
    }
  };

  return (
    <div>
      <h2>Sign In</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">Sign In</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default SignInPage;






// // src/Register.js
// import React, { useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// const AddClientForm = () => {
//     const [username, setUsername] = useState('');
//     const [password, setPassword] = useState('');
//     const navigate = useNavigate();

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         try {
//             await axios.post('http://localhost:5000/register', { username, password });
//             alert('Registration successful');
//             navigate('/login'); // Redirect to login page
//         } catch (err) {
//             alert('Error registering');
//         }
//     };

//     return (
//         <form onSubmit={handleSubmit}>
//             <h2>Register</h2>
//             <input 
//                 type="text" 
//                 placeholder="Username" 
//                 value={username}
//                 onChange={(e) => setUsername(e.target.value)}
//             />
//             <input 
//                 type="password" 
//                 placeholder="Password" 
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//             />
//             <button type="submit">Register</button>
//         </form>
//     );
// };

// export default AddClientForm;



// const express = require('express');
// const mongoose = require('mongoose');
// const User = require('./models/User');
// const bcrypt = require('bcrypt');
// const jwt = require('jsonwebtoken');
// const bodyParser = require('body-parser');
// const cors = require('cors');


// const app = express();
// const PORT = process.env.PORT || 5000;
// const JWT_SECRET = 'your_jwt_secret'; // Use a more secure secret in production

// app.use(bodyParser.json());
// app.use(cors());

// // Connect to MongoDB
// mongoose.connect('mongodb://localhost:27017/user-auth', {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
// });
// // admin@gmail.com
// // Register Route
// app.post('/register', async (req, res) => {
//     const { username, password } = req.body;
//     try {
//         const hashedPassword = await bcrypt.hash(password, 10);
//         const user = new User({ username, password: hashedPassword });
//         await user.save();
//         res.status(201).send('User registered');
//     } catch (err) {
//         res.status(500).send('Error registering user');
//     }
// });

// // Login Route
// app.post('/login', async (req, res) => {
//     const { username, password } = req.body;
//     try {
//         const user = await User.findOne({ username });
//         if (!user) return res.status(400).send('User not found');

//         const match = await bcrypt.compare(password, user.password);
//         if (!match) return res.status(400).send('Invalid credentials');

//         const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '1h' });
//         res.json({ token });
//     } catch (err) {
//         res.status(500).send('Error logging in');
//     }
// });

// app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
// });

// models/User.js
// const mongoose = require('mongoose');

// const UserSchema = new mongoose.Schema({
//     username: { type: String, required: true, unique: true },
//     password: { type: String, required: true },
// });

// module.exports = mongoose.model('User', UserSchema);
