import React, { useState } from "react";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div
      className="login-container flex items-center justify-center min-h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da')",
      }}
    >
      <form className="bg-white p-6 rounded shadow-md w-80">
        <h1 className="text-3xl font-bold text-center mb-6 text-black">
          {isLogin ? "Welcome Back!" : "Create Account"}
        </h1>

        {/* Username */}
        {!isLogin && (
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Username
            </label>
            <input
              className="border rounded w-full py-2 px-3"
              type="text"
              placeholder="Username"
            />
          </div>
        )}

        {/* Email */}
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Email
          </label>
          <input
            className="border rounded w-full py-2 px-3"
            type="email"
            placeholder="Email"
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Password
          </label>
          <input
            className="border rounded w-full py-2 px-3"
            type="password"
            placeholder="Password"
          />
        </div>

        {/* Confirm Password (only for signup) */}
        {!isLogin ? (
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Confirm Password
            </label>
            <input
              className="border rounded w-full py-2 px-3"
              type="password"
              placeholder="Confirm Password"
            />
          </div>
        ) : null}

        {/* Button */}
        <button className="w-full bg-blue-500 hover:bg-blue-700 text-white py-2 rounded mt-2">
          {isLogin ? "Login" : "Sign Up"}
        </button>

        {/* Toggle */}
        <p className="text-center text-gray-500 text-sm mt-4">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <span
            className="text-blue-500 cursor-pointer ml-1"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "Sign Up" : "Login"}
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;