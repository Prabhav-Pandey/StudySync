import { useEffect, useState } from "react";

import { auth, db } from "../firebase";

import {
  collection,
  getDocs,
} from "firebase/firestore";

import { Link } from "react-router-dom";

import BottomNav from "../components/BottomNav";

function Matches() {
  const [matchedUsers, setMatchedUsers] =
    useState([]);

  useEffect(() => {
    fetchMatches();
  }, []);

  const fetchMatches = async () => {
    const matchesSnapshot = await getDocs(
      collection(db, "matches")
    );

    const usersSnapshot = await getDocs(
      collection(db, "users")
    );

    const allUsers = [];

    usersSnapshot.forEach((doc) => {
      allUsers.push(doc.data());
    });

    const myMatches = [];

    matchesSnapshot.forEach((doc) => {
      const data = doc.data();

      if (data.users.includes(auth.currentUser.uid)) {
        const otherUserId = data.users.find(
          (id) => id !== auth.currentUser.uid
        );

        const matchedUser = allUsers.find(
          (user) => user.uid === otherUserId
        );

        if (matchedUser) {
          myMatches.push(matchedUser);
        }
      }
    });

    setMatchedUsers(myMatches);
  };

  return (
    <div className="min-h-screen bg-black text-white p-5 pb-28">

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-3xl font-bold">
          Your Matches
        </h1>

        <Link
          to="/dashboard"
          className="bg-white text-black px-4 py-2 rounded-full font-bold"
        >
          Discover
        </Link>
      </div>

      <div className="flex flex-col gap-5">

        {matchedUsers.length === 0 ? (
          <p className="text-gray-400 text-center">
            No matches yet
          </p>
        ) : (
          matchedUsers.map((user) => (
            <div
              key={user.uid}
              className="bg-zinc-900 p-5 rounded-2xl"
            >

              <img
                src={`https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`}
                alt="avatar"
                className="w-20 h-20 rounded-full bg-white mb-4"
              />

              <h2 className="text-2xl font-bold">
                {user.name}
              </h2>

              <p className="text-gray-400">
                {user.course} • Year{" "}
                {user.year}
              </p>

              <div className="mt-4 flex flex-col gap-1 text-gray-300">

                <p>
                  📚 Study Hours:{" "}
                  {user.studyHours}
                </p>

                <p>
                  ⚡ Consistency:{" "}
                  {user.consistency}
                </p>

                <p>
                  🌙 Night Owl:{" "}
                  {user.nightOwl}
                </p>

              </div>

              <div className="flex gap-3 mt-5">

                <Link
                  to={`/chat/${user.uid}`}
                  className="flex-1 bg-green-500 px-5 py-3 rounded-full font-bold text-center"
                >
                  Chat
                </Link>

                <Link
                  to={`/schedule/${user.uid}`}
                  className="flex-1 bg-white text-black px-5 py-3 rounded-full font-bold text-center"
                >
                  Schedule
                </Link>

              </div>
            </div>
          ))
        )}
      </div>

      <BottomNav />

    </div>
  );
}

export default Matches;