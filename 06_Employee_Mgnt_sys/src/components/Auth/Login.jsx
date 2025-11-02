import React, { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    console.log("Email is..", email);
    console.log("password is ", password);

    setEmail("");
    setPassword("");
  };
  return (
    <div className="h-screen w-screen flex items-center justify-center bg-black">
      <div className="w-80  p-8 rounded-xl shadow-lg border-2 border-red-600">
        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
          className="flex flex-col space-y-4"
        >
          <input
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            required
            type="email"
            className="pHolder w-full h-12 px-5 border-2 border-gray-400 rounded-md  focus:outline-none focus:ring-2 focus:ring-red-500
             hover:border-red-500 transition"
            placeholder="Enter email..."
          />
          <input
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            required
            type="password"
            className="pHolder w-full h-12 px-5 border-2 border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500
             hover:border-red-500 transition"
            placeholder="Enter password..."
          />
          <button
            type="submit"
            className="bg-red-600 text-white  py-2 rounded-md hover:bg-red-700 transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
