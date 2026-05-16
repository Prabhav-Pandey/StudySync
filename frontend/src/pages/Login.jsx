import { useState } from "react";
import {
  signInWithEmailAndPassword,
} from "firebase/auth";

import { auth } from "../firebase";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      if (!userCredential.user.emailVerified) {
        alert("Please verify your email first.");
        return;
      }

      navigate("/onboarding");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <form
        onSubmit={handleLogin}
        className="bg-zinc-900 p-10 rounded-2xl w-[400px] flex flex-col gap-5"
      >
        <h1 className="text-white text-4xl font-bold text-center">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="p-3 rounded-lg bg-zinc-800 text-white"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="p-3 rounded-lg bg-zinc-800 text-white"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="bg-white text-black p-3 rounded-lg font-bold">
          Login
        </button>

        <p className="text-gray-400 text-center">
          Don't have an account?{" "}
          <Link to="/" className="text-white">
            Signup
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;