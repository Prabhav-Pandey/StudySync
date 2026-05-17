import { useState } from "react";

import {
  signInWithEmailAndPassword,
} from "firebase/auth";

import {
  doc,
  getDoc,
} from "firebase/firestore";

import {
  auth,
  db,
} from "../firebase";

import {
  useNavigate,
  Link,
} from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleLogin = async (
    e
  ) => {

    e.preventDefault();

    try {

      setLoading(true);

      const userCredential =
        await signInWithEmailAndPassword(
          auth,
          email,
          password
        );

      const user =
        userCredential.user;

      const userRef = doc(
        db,
        "users",
        user.uid
      );

      const userSnap =
        await getDoc(userRef);

      if (
        userSnap.exists()
      ) {

        const userData =
          userSnap.data();

        if (
          userData.profileCompleted
        ) {

          navigate("/dashboard");

        } else {

          navigate("/onboarding");
        }

      } else {

        navigate("/onboarding");
      }

    } catch (error) {

      alert(error.message);

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-zinc-900 p-8 rounded-3xl border border-zinc-800">

        <h1 className="text-4xl font-bold text-center mb-2">

          StudySync AI

        </h1>

        <p className="text-zinc-400 text-center mb-8">

          Login to continue

        </p>

        <form
          onSubmit={handleLogin}
          className="space-y-5"
        >

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            className="w-full p-4 rounded-xl bg-black border border-zinc-700 outline-none"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            className="w-full p-4 rounded-xl bg-black border border-zinc-700 outline-none"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-white text-black py-4 rounded-xl font-bold hover:scale-[1.02] transition"
          >

            {loading
              ? "Logging in..."
              : "Login"}

          </button>

        </form>

        <p className="text-center text-zinc-400 mt-6">

          Don’t have an account?{" "}

          <Link
            to="/signup"
            className="text-white font-semibold"
          >
            Signup
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Login;