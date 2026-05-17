import { useEffect, useState } from "react";

import {
  collection,
  getDocs,
  doc,
  getDoc,
  updateDoc,
  arrayUnion,
} from "firebase/firestore";

import {
  auth,
  db,
} from "../firebase";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import BottomNav from "../components/BottomNav";

function Dashboard() {

  const [matches, setMatches] =
    useState([]);

  const [currentIndex, setCurrentIndex] =
    useState(0);

  const [loading, setLoading] =
    useState(true);

  const [showPopup,
    setShowPopup] =
    useState(false);

  const [exitX, setExitX] =
    useState(0);

  const getMatchPercentage = async (
    currentUser,
    targetUser
  ) => {

    try {

      const response =
        await fetch(
          "https://studysync-t2yr.onrender.com/match",
          {

            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              currentUser,
              targetUser,
            }),
          }
        );

      const data =
        await response.json();

      return data.matchPercentage;

    } catch (error) {

      console.error(error);

      return 0;
    }
  };

  useEffect(() => {

    fetchMatches();

  }, []);

  const fetchMatches = async () => {

    try {

      const currentUser =
        auth.currentUser;

      if (!currentUser)
        return;

      const currentUserRef =
        doc(
          db,
          "users",
          currentUser.uid
        );

      const currentUserSnap =
        await getDoc(
          currentUserRef
        );

      if (
        !currentUserSnap.exists()
      ) return;

      const currentUserData =
        currentUserSnap.data();

      const usersSnapshot =
        await getDocs(
          collection(db, "users")
        );

      const allUsers =
        usersSnapshot.docs.map(
          (doc) => ({
            uid: doc.id,
            ...doc.data(),
          })
        );

      const otherUsers =
        allUsers.filter(
          (user) =>
            user.uid !==
            currentUser.uid
        );

      const usersWithMatches =
        await Promise.all(

          otherUsers.map(
            async (user) => {

              const matchPercentage =
                await getMatchPercentage(
                  currentUserData,
                  user
                );

              return {
                ...user,
                matchPercentage,
              };
            }
          )
        );

      usersWithMatches.sort(
        (a, b) =>
          b.matchPercentage -
          a.matchPercentage
      );

      setMatches(
        usersWithMatches
      );

      setLoading(false);

    } catch (error) {

      console.error(error);

      setLoading(false);
    }
  };

  const nextCard = () => {

    if (
      currentIndex <
      matches.length - 1
    ) {

      setCurrentIndex(
        currentIndex + 1
      );

      setExitX(0);
    }
  };

  const handleInterested =
    async () => {

      try {

        setExitX(300);

        const currentUser =
          auth.currentUser;

        if (!currentUser)
          return;

        const currentMatch =
          matches[currentIndex];

        const currentUserRef =
          doc(
            db,
            "users",
            currentUser.uid
          );

        await updateDoc(
          currentUserRef,
          {

            likedUsers:
              arrayUnion(
                currentMatch.uid
              ),
          }
        );

        setShowPopup(true);

        setTimeout(() => {

          setShowPopup(false);

          nextCard();

        }, 500);

      } catch (error) {

        console.error(error);
      }
    };

  const handleSkip = () => {

    setExitX(-300);

    setTimeout(() => {

      nextCard();

    }, 300);
  };

  if (loading) {

    return (

      <div className="min-h-screen bg-black text-white flex items-center justify-center text-2xl">

        Finding Matches...

      </div>
    );
  }

  const currentMatch =
    matches[currentIndex];

  return (

    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4 pb-24 overflow-hidden">

      <div className="w-full max-w-md">

        <div className="mb-8">

          <h1 className="text-4xl font-bold">

            Discover

          </h1>

          <p className="text-zinc-400 mt-2">

            AI powered study partner recommendations

          </p>

        </div>

        {!currentMatch ? (

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10 text-center">

            <h2 className="text-3xl font-bold">

              No More Matches

            </h2>

            <p className="text-zinc-400 mt-3">

              More students will appear soon.

            </p>

          </div>

        ) : (

          <AnimatePresence mode="wait">

            <motion.div

              key={currentMatch.uid}

              drag="x"

              dragConstraints={{
                left: 0,
                right: 0,
              }}

              onDragEnd={(
                event,
                info
              ) => {

                if (
                  info.offset.x > 120
                ) {

                  handleInterested();

                } else if (
                  info.offset.x < -120
                ) {

                  handleSkip();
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
                x: exitX,
                rotate:
                  exitX > 0
                    ? 12
                    : -12,
              }}

              transition={{
                duration: 0.35,
              }}

              whileDrag={{
                scale: 1.03,
                rotate: 6,
              }}

              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-2xl"
            >

              <div className="flex items-start justify-between">

                <div>

                  <h2 className="text-3xl font-bold">

                    {
                      currentMatch.name
                    }

                  </h2>

                  <p className="text-zinc-400 mt-2">

                    {
                      currentMatch.year
                    }

                  </p>

                  <p className="text-zinc-400">

                    {
                      currentMatch.subject
                    }

                  </p>

                </div>

                <div className="bg-green-500 text-black px-4 py-2 rounded-full font-bold text-lg">

                  {
                    currentMatch.matchPercentage
                  }
                  %

                </div>

              </div>

              <div className="mt-8 space-y-5">

                <div>

                  <div className="flex justify-between mb-1">

                    <span>
                      Study Hours
                    </span>

                    <span>
                      {
                        currentMatch.studyHours
                      }
                    </span>

                  </div>

                  <div className="h-2 bg-zinc-700 rounded-full overflow-hidden">

                    <div
                      className="h-full bg-red-500"
                      style={{
                        width: `${
                          currentMatch.studyHours * 10
                        }%`,
                      }}
                    />

                  </div>

                </div>

                <div>

                  <div className="flex justify-between mb-1">

                    <span>
                      Group Study
                    </span>

                    <span>
                      {
                        currentMatch.groupStudy
                      }
                    </span>

                  </div>

                  <div className="h-2 bg-zinc-700 rounded-full overflow-hidden">

                    <div
                      className="h-full bg-blue-500"
                      style={{
                        width: `${
                          currentMatch.groupStudy * 10
                        }%`,
                      }}
                    />

                  </div>

                </div>

                <div>

                  <div className="flex justify-between mb-1">

                    <span>
                      Consistency
                    </span>

                    <span>
                      {
                        currentMatch.consistency
                      }
                    </span>

                  </div>

                  <div className="h-2 bg-zinc-700 rounded-full overflow-hidden">

                    <div
                      className="h-full bg-green-500"
                      style={{
                        width: `${
                          currentMatch.consistency * 10
                        }%`,
                      }}
                    />

                  </div>

                </div>

                <div>

                  <div className="flex justify-between mb-1">

                    <span>
                      Night Owl
                    </span>

                    <span>
                      {
                        currentMatch.nightOwl
                      }
                    </span>

                  </div>

                  <div className="h-2 bg-zinc-700 rounded-full overflow-hidden">

                    <div
                      className="h-full bg-yellow-500"
                      style={{
                        width: `${
                          currentMatch.nightOwl * 10
                        }%`,
                      }}
                    />

                  </div>

                </div>

              </div>

              <div className="grid grid-cols-2 gap-4 mt-10">

                <button
                  onClick={
                    handleSkip
                  }
                  className="bg-zinc-800 py-4 rounded-2xl font-bold hover:bg-zinc-700 transition"
                >
                  Skip
                </button>

                <button
                  onClick={
                    handleInterested
                  }
                  className="bg-white text-black py-4 rounded-2xl font-bold hover:scale-[1.02] transition"
                >
                  Interested
                </button>

              </div>

            </motion.div>

          </AnimatePresence>
        )}

      </div>

      <AnimatePresence>

        {showPopup && (

          <motion.div

            initial={{
              opacity: 0,
              scale: 0.7,
            }}

            animate={{
              opacity: 1,
              scale: 1,
            }}

            exit={{
              opacity: 0,
              scale: 0.7,
            }}

            className="fixed inset-0 flex items-center justify-center bg-black/60 z-50"
          >

            <div className="bg-white text-black px-10 py-8 rounded-3xl text-center shadow-2xl">

              <h2 className="text-4xl font-bold">

                Interest Sent

              </h2>

              <p className="mt-3 text-lg">

                Waiting for mutual match...

              </p>

            </div>

          </motion.div>
        )}

      </AnimatePresence>

      <BottomNav />

    </div>
  );
}

export default Dashboard;