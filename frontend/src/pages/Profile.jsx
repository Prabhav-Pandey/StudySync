import { useEffect, useState } from "react";

import { auth, db } from "../firebase";

import {
  doc,
  getDoc,
  updateDoc,
} from "firebase/firestore";

import { signOut } from "firebase/auth";

import { useNavigate } from "react-router-dom";

import BottomNav from "../components/BottomNav";

function Profile() {
  const [userData, setUserData] =
    useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    const userRef = doc(
      db,
      "users",
      auth.currentUser.uid
    );

    const snapshot = await getDoc(userRef);

    if (snapshot.exists()) {
      setUserData(snapshot.data());
    }
  };

  const handleSliderChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: Number(e.target.value),
    });
  };

  const saveProfile = async () => {
    const userRef = doc(
      db,
      "users",
      auth.currentUser.uid
    );

    await updateDoc(userRef, {
      studyHours: userData.studyHours,
      groupStudy: userData.groupStudy,
      consistency: userData.consistency,
      nightOwl: userData.nightOwl,
      competitive: userData.competitive,
    });

    alert("✅ Profile Updated!");
  };

  const logout = async () => {
    await signOut(auth);

    navigate("/login");
  };

  if (!userData) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-5 pb-28 flex justify-center">

      <div className="w-full max-w-md flex flex-col gap-5">

        <div className="bg-zinc-900 rounded-3xl p-6 shadow-2xl">

          <div className="flex flex-col items-center text-center">

            <img
              src={`https://api.dicebear.com/7.x/initials/svg?seed=${userData.name}`}
              alt="avatar"
              className="w-28 h-28 rounded-full bg-white mb-4"
            />

            <h1 className="text-3xl font-bold">
              {userData.name}
            </h1>

            <p className="text-gray-400 mt-2">
              {userData.course} • Year{" "}
              {userData.year}
            </p>
          </div>
        </div>

        <div className="bg-zinc-900 rounded-3xl p-6 flex flex-col gap-6">

          <h2 className="text-2xl font-bold">
            Edit Preferences
          </h2>

          <div>
            <div className="flex justify-between mb-2">
              <span>Study Hours</span>
              <span>{userData.studyHours}</span>
            </div>

            <input
              type="range"
              min="1"
              max="12"
              name="studyHours"
              value={userData.studyHours}
              onChange={handleSliderChange}
              className="w-full"
            />
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <span>Group Study</span>
              <span>{userData.groupStudy}</span>
            </div>

            <input
              type="range"
              min="1"
              max="10"
              name="groupStudy"
              value={userData.groupStudy}
              onChange={handleSliderChange}
              className="w-full"
            />
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <span>Consistency</span>
              <span>{userData.consistency}</span>
            </div>

            <input
              type="range"
              min="1"
              max="10"
              name="consistency"
              value={userData.consistency}
              onChange={handleSliderChange}
              className="w-full"
            />
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <span>Night Owl</span>
              <span>{userData.nightOwl}</span>
            </div>

            <input
              type="range"
              min="1"
              max="10"
              name="nightOwl"
              value={userData.nightOwl}
              onChange={handleSliderChange}
              className="w-full"
            />
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <span>Competitive</span>
              <span>{userData.competitive}</span>
            </div>

            <input
              type="range"
              min="1"
              max="10"
              name="competitive"
              value={userData.competitive}
              onChange={handleSliderChange}
              className="w-full"
            />
          </div>

          <button
            onClick={saveProfile}
            className="bg-green-500 text-black py-4 rounded-2xl font-bold"
          >
            Save Changes
          </button>

          <button
            onClick={logout}
            className="bg-red-500 py-4 rounded-2xl font-bold"
          >
            Logout
          </button>

        </div>
      </div>

      <BottomNav />

    </div>
  );
}

export default Profile;