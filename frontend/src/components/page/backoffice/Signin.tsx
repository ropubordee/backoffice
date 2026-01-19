import React, { useState } from "react";
import axios, { AxiosError } from "axios";
import Swal from "sweetalert2";
import config from "../../../config";
import { useNavigate } from "react-router-dom";
const Signin = () => {
  const [user, setUser] = useState({});

  const navigate = useNavigate();
  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await axios.post(config.ApiPath + "/api/signin", user);

      if (res.data.token !== undefined) {
        localStorage.setItem("token", res.data.token);
        navigate("/home");
      }
    } catch (error) {
      const err = error as AxiosError;

      if (err.response?.status === 401) {
        Swal.fire({
          title: "sign in",
          text: "username or password invalid",
          icon: "warning",
        });
      } else {
        Swal.fire({
          title: "error",
          text: err.message,
          icon: "error",
        });
      }
    }
  };

  return (
    <div>
      <div className="flex items-center justify-center min-h-screen bg-slate-50">
        <div className="w-full max-w-xs p-6 bg-white rounded-xl shadow-md">
          <h1 className="text-xl font-bold text-gray-800 mb-6">Login</h1>

          <form className="space-y-4" onSubmit={handleSignIn}>
            <div>
              <input
                type="text"
                placeholder="Username"
                onChange={(e) => setUser({ ...user, username: e.target.value })}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <input
                type="password"
                placeholder="Password"
                onChange={(e) => setUser({ ...user, password: e.target.value })}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 active:scale-[0.98] transition-all"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signin;
