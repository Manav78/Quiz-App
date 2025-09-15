import React, { useState } from 'react';

const Auth = ({ setUserAuthenticated }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleAuth = (e) => {
  e.preventDefault();

  if (isSignup) {
    const user = { username, password };

    // Save under "user" (not the username string)
    sessionStorage.setItem("user", JSON.stringify(user));

    alert("Account created successfully! Please login.");
    setIsSignup(false);
    setUsername("");
    setPassword("");
  } else {
    const storedUser = sessionStorage.getItem("user");

    if (storedUser) {
      const user = JSON.parse(storedUser);
      if (user.username === username && user.password === password) {
        sessionStorage.setItem("user", JSON.stringify(user)); // keep logged in
        setUserAuthenticated(true);
      } else {
        alert("Invalid username or password. Please try again.");
      }
    } else {
      alert("User does not exist. Please sign up.");
    }
  }
};


  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
      <div className="bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-sm">
        <h2 className="text-3xl font-bold text-center mb-6 text-indigo-400">
          {isSignup ? 'Create Your Account' : 'Welcome Back'}
        </h2>
        <form onSubmit={handleAuth}>
          <div className="mb-4">
            <label className="block text-sm text-gray-400 mb-1" htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="mb-6">
            <label className="block text-sm text-gray-400 mb-1" htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <button
            type="submit"
            className="w-full p-3 bg-indigo-600 text-white rounded-md font-semibold hover:bg-indigo-700 transition duration-300"
          >
            {isSignup ? 'Sign Up' : 'Log In'}
          </button>
        </form>
        <button
          type="button"
          onClick={() => {
            setIsSignup(!isSignup);
            setUsername(''); 
            setPassword(''); 
          }}
          className="w-full mt-4 text-gray-400 text-center hover:text-indigo-400 transition duration-300"
        >
          {isSignup ? 'Already have an account? Log In' : 'Don’t have an account? Sign Up'}
        </button>
      </div>
    </div>
  );
};

export default Auth;