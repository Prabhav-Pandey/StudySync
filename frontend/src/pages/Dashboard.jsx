import { useEffect, useState } from "react";

import { auth, db } from "../firebase";

import {
  collection,
  getDocs,
  addDoc,
} from "firebase/firestore";

import { Link } from "react-router-dom";

import BottomNav from "../components/BottomNav";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

function Dashboard() {
  const [users, setUsers] = useState([]);

  const [currentIndex, setCurrentIndex] =
    useState(0);

  const [upcomingSessions, setUpcomingSessions] =
    useState([]);

  useEffect(() => {
    fetchUsers();
    fetchSessions();
  }, []);

  const fetchUsers = async () => {
    const querySnapshot = await getDocs(
      collection(db, "users")
    );

    const fetchedUsers = [];

    querySnapshot.forEach((doc) => {
      const userData = doc.data();

      if (
        userData.uid !== auth.currentUser.uid
      ) {
        fetchedUsers.push(userData);
      }
    });

    setUsers(fetchedUsers);
  };

  const fetchSessions = async () => {
    const snapshot = await getDocs(
      collection(db, "sessions")
    );

    const sessions = [];

    snapshot.forEach((doc) => {
      const data = doc.data();

      if (
        data.host === auth.currentUser.uid ||
        data.participant === auth.currentUser.uid
      ) {
        sessions.push(data);
      }
    });

    sessions.sort((a, b) => {
      const dateA = new Date(
        `${a.date} ${a.time}`
      );

      const dateB = new Date(
        `${b.date} ${b.time}`
      );

      return dateA - dateB;
    });

    setUpcomingSessions(sessions);
  };

  if (users.length === 0) {
    return (
      <div className="min-h-screen bg-black p-5 flex flex-col items-center">

        <div className="w-full max-w-md animate-pulse">

          <div className="h-10 bg-zinc-800 rounded-xl mb-8"></div>

          <div className="bg-zinc-900 rounded-3xl p-6">

            <div className="w-28 h-28 rounded-full bg-zinc-800 mx-auto mb-6"></div>

            <div className="h-8 bg-zinc-800 rounded-xl mb-4"></div>

            <div className="h-5 bg-zinc-800 rounded-xl mb-6"></div>

            <div className="space-y-3">

              <div className="h-16 bg-zinc-800 rounded-2xl"></div>

              <div className="h-16 bg-zinc-800 rounded-2xl"></div>

              <div className="h-16 bg-zinc-800 rounded-2xl"></div>

            </div>

          </div>
        </div>
      </div>
    );
  }

  const currentUser = users[currentIndex];

  const calculateMatch = () => {
    let score = 0;

    score +=
      10 -
      Math.abs(
        currentUser.studyHours - 6
      );

    score +=
      10 -
      Math.abs(
        currentUser.consistency - 8
      );

    score +=
      10 -
      Math.abs(
        currentUser.groupStudy - 7
      );

    score +=
      10 -
      Math.abs(
        currentUser.nightOwl - 5
      );

    score +=
      10 -
      Math.abs(
        currentUser.competitive - 6
      );

    return Math.min(score * 2, 100);
  };

  const matchPercentage = calculateMatch();

  const handlePass = () => {
    setCurrentIndex((prev) =>
      prev + 1 >= users.length ? 0 : prev + 1
    );
  };

  const handleLike = async () => {
    const snapshot = await getDocs(
      collection(db, "matches")
    );

    let alreadyMatched = false;

    snapshot.forEach((doc) => {
      const data = doc.data();

      const users = data.users;

      if (
        users.includes(auth.currentUser.uid) &&
        users.includes(currentUser.uid)
      ) {
        alreadyMatched = true;
      }
    });

    if (alreadyMatched) {
      alert("⚠️ Match already exists");

      handlePass();

      return;
    }

    await addDoc(collection(db, "matches"), {
      users: [
        auth.currentUser.uid,
        currentUser.uid,
      ],
    });

    alert("🎉 Match Created!");

    handlePass();
  };

  return (
    <div className="min-h-screen bg-black text-white p-5 pb-28 flex flex-col items-center">

      <div className="w-full max-w-md flex justify-between items-center mb-8">

        <h1 className="text-3xl font-bold">
          StudySync
        </h1>

        <div className="flex gap-3">

          <Link
            to="/profile"
            className="bg-zinc-700 px-4 py-2 rounded-full font-bold"
          >
            Profile
          </Link>

          <Link
            to="/matches"
            className="bg-white text-black px-4 py-2 rounded-full font-bold"
          >
            Matches
          </Link>

        </div>
      </div>

      <AnimatePresence mode="wait">

        <motion.div
          key={currentUser.uid}

          drag="x"

          dragConstraints={{
            left: 0,
            right: 0,
          }}

          onDragEnd={(event, info) => {
            if (info.offset.x > 120) {
              handleLike();
            } else if (info.offset.x < -120) {
              handlePass();
            }
          }}

          initial={{
            opacity: 0,
            scale: 0.9,
            y: 40,
          }}

          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}

          exit={{
            opacity: 0,
            x: 200,
            rotate: 15,
          }}

          transition={{
            duration: 0.35,
          }}

          whileDrag={{
            scale: 1.03,
            rotate: 6,
          }}

          className="bg-zinc-900 w-full max-w-md rounded-3xl p-6 shadow-2xl"
        >

          <div className="flex flex-col items-center text-center">

            <img
              src={`https://api.dicebear.com/7.x/initials/svg?seed=${currentUser.name}`}
              alt="avatar"
              className="w-28 h-28 rounded-full bg-white mb-4"
            />

            <h2 className="text-3xl font-bold">
              {currentUser.name}
            </h2>

            <p className="text-gray-400 mt-1">
              {currentUser.course} • Year{" "}
              {currentUser.year}
            </p>

            <div className="mt-6 bg-green-500 px-5 py-2 rounded-full text-black font-bold text-lg">
              {matchPercentage}% Match
            </div>

            <div className="mt-6 w-full flex flex-col gap-3 text-left">

              <div className="bg-zinc-800 p-4 rounded-2xl">
                📚 Study Hours:{" "}
                {currentUser.studyHours}
              </div>

              <div className="bg-zinc-800 p-4 rounded-2xl">
                👥 Group Study:{" "}
                {currentUser.groupStudy}
              </div>

              <div className="bg-zinc-800 p-4 rounded-2xl">
                ⚡ Consistency:{" "}
                {currentUser.consistency}
              </div>

              <div className="bg-zinc-800 p-4 rounded-2xl">
                🌙 Night Owl:{" "}
                {currentUser.nightOwl}
              </div>

              <div className="bg-zinc-800 p-4 rounded-2xl">
                🏆 Competitive:{" "}
                {currentUser.competitive}
              </div>

            </div>

            <div className="flex gap-4 mt-8 w-full">

              <button
                onClick={handlePass}
                className="flex-1 bg-zinc-700 py-4 rounded-full font-bold"
              >
                Pass
              </button>

              <button
                onClick={handleLike}
                className="flex-1 bg-green-500 text-black py-4 rounded-full font-bold"
              >
                Match
              </button>

            </div>

          </div>
        </motion.div>

      </AnimatePresence>

      <div className="w-full max-w-md mt-10">

        <h2 className="text-2xl font-bold mb-5">
          Upcoming Sessions
        </h2>

        <div className="flex flex-col gap-4">

          {upcomingSessions.length === 0 ? (
            <div className="bg-zinc-900 p-5 rounded-2xl text-gray-400">
              No upcoming sessions
            </div>
          ) : (
            upcomingSessions.map(
              (session, index) => (
                <div
                  key={index}
                  className="bg-zinc-900 p-5 rounded-2xl"
                >
                  <h3 className="text-xl font-bold">
                    {session.title}
                  </h3>

                  <p className="text-gray-400 mt-2">
                    📅 {session.date}
                  </p>

                  <p className="text-gray-400">
                    🕒 {session.time}
                  </p>
                </div>
              )
            )
          )}

        </div>
      </div>

      <BottomNav />

    </div>
  );
}

export default Dashboard;