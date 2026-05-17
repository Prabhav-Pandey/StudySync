import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import {
  onAuthStateChanged,
} from "firebase/auth";

import {
  auth,
} from "./firebase";

import {
  useEffect,
  useState,
} from "react";

import Signup from "./pages/Signup";

import Login from "./pages/Login";

import Onboarding from "./pages/Onboarding";

import Dashboard from "./pages/Dashboard";

import Matches from "./pages/Matches";

import Schedule from "./pages/Schedule";

import Profile from "./pages/Profile";

import Chat from "./pages/Chat";

function App() {

  const [user, setUser] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    const unsubscribe =
      onAuthStateChanged(
        auth,
        (currentUser) => {

          setUser(
            currentUser
          );

          setLoading(false);
        }
      );

    return () =>
      unsubscribe();

  }, []);

  if (loading) {

    return (

      <div className="min-h-screen bg-black text-white flex items-center justify-center text-2xl">

        Loading...

      </div>
    );
  }

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/signup"
          element={<Signup />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/onboarding"
          element={
            user ? (
              <Onboarding />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/dashboard"
          element={
            user ? (
              <Dashboard />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/matches"
          element={
            user ? (
              <Matches />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/schedule"
          element={
            user ? (
              <Schedule />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/profile"
          element={
            user ? (
              <Profile />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/chat/:id"
          element={
            user ? (
              <Chat />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="*"
          element={

            user ? (

              <Navigate to="/dashboard" />

            ) : (

              <Navigate to="/login" />
            )
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;