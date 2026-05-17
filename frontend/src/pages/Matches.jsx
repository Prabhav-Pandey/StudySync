import { useEffect, useState } from "react";

import {
  collection,
  onSnapshot,
  doc,
  getDoc,
} from "firebase/firestore";

import {
  auth,
  db,
} from "../firebase";

import {
  useNavigate,
} from "react-router-dom";

import BottomNav from "../components/BottomNav";

function Matches() {

  const navigate = useNavigate();

  const [matches, setMatches] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    const unsubscribe =
      onSnapshot(

        collection(db, "users"),

        async (
          snapshot
        ) => {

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

            const currentUserLikes =
              currentUserData.likedUsers || [];

            const allUsers =
              snapshot.docs.map(
                (doc) => ({
                  uid: doc.id,
                  ...doc.data(),
                })
              );

            const mutualMatches =
              allUsers.filter(
                (user) => {

                  if (
                    user.uid ===
                    currentUser.uid
                  ) {
                    return false;
                  }

                  const theirLikes =
                    user.likedUsers || [];

                  return (
                    currentUserLikes.includes(
                      user.uid
                    ) &&
                    theirLikes.includes(
                      currentUser.uid
                    )
                  );
                }
              );

            setMatches(
              mutualMatches
            );

            setLoading(false);

          } catch (error) {

            console.error(error);

            setLoading(false);
          }
        }
      );

    return () =>
      unsubscribe();

  }, []);

  if (loading) {

    return (

      <div className="min-h-screen bg-black text-white flex items-center justify-center text-2xl">

        Loading Matches...

      </div>
    );
  }

  return (

    <div className="min-h-screen bg-black text-white px-4 py-8 pb-24">

      <div className="max-w-5xl mx-auto">

        <div className="mb-10">

          <h1 className="text-4xl font-bold">

            Your Matches ❤️

          </h1>

          <p className="text-zinc-400 mt-2">

            Real-time mutual study matches

          </p>

        </div>

        {matches.length === 0 ? (

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10 text-center">

            <h2 className="text-3xl font-bold">

              No Matches Yet

            </h2>

            <p className="text-zinc-400 mt-4">

              Start sending interests from Discover page.

            </p>

          </div>

        ) : (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {matches.map(
              (user) => (

                <div
                  key={user.uid}
                  className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6"
                >

                  <div className="flex items-start justify-between">

                    <div>

                      <h2 className="text-2xl font-bold">

                        {
                          user.name
                        }

                      </h2>

                      <p className="text-zinc-400 mt-2">

                        {
                          user.year
                        }

                      </p>

                      <p className="text-zinc-400">

                        {
                          user.subject
                        }

                      </p>

                    </div>

                    <div className="bg-green-500 text-black px-3 py-1 rounded-full font-bold">

                      MATCH

                    </div>

                  </div>

                  <div className="mt-6 space-y-2 text-zinc-300">

                    <p>
                      📚 Study Hours:
                      {" "}
                      {
                        user.studyHours
                      }
                    </p>

                    <p>
                      👥 Group Study:
                      {" "}
                      {
                        user.groupStudy
                      }
                    </p>

                    <p>
                      ⚡ Consistency:
                      {" "}
                      {
                        user.consistency
                      }
                    </p>

                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-8">

                    <button
                      onClick={() =>
                        navigate(
                          `/chat/${user.uid}`
                        )
                      }
                      className="bg-white text-black py-3 rounded-2xl font-bold hover:scale-[1.02] transition"
                    >
                      Chat
                    </button>

                    <button
                      onClick={() =>
                        navigate(
                          "/schedule"
                        )
                      }
                      className="bg-zinc-800 py-3 rounded-2xl font-bold hover:bg-zinc-700 transition"
                    >
                      Schedule
                    </button>

                  </div>

                </div>
              )
            )}

          </div>
        )}

      </div>

      <BottomNav />

    </div>
  );
}

export default Matches;