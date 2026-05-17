import { useEffect, useState } from "react";

import {
  auth,
  db,
} from "../firebase";

import {
  doc,
  getDoc,
  updateDoc,
} from "firebase/firestore";

import {
  signOut,
} from "firebase/auth";

import {
  useNavigate,
} from "react-router-dom";

import BottomNav from "../components/BottomNav";

function Profile() {

  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [userData, setUserData] =
    useState({

      name: "",

      subject: "",

      year: "",

      studyHours: 5,

      groupStudy: 5,

      consistency: 5,

      nightOwl: 5,

      competitive: 5,

      sessions: [],

      likedUsers: [],
    });

  useEffect(() => {

    fetchProfile();

  }, []);

  const fetchProfile = async () => {

    try {

      const user =
        auth.currentUser;

      if (!user) return;

      const userRef =
        doc(
          db,
          "users",
          user.uid
        );

      const userSnap =
        await getDoc(
          userRef
        );

      if (
        userSnap.exists()
      ) {

        setUserData(
          userSnap.data()
        );
      }

      setLoading(false);

    } catch (error) {

      console.error(error);

      setLoading(false);
    }
  };

  const handleSave =
    async () => {

      try {

        setSaving(true);

        const user =
          auth.currentUser;

        if (!user) return;

        const userRef =
          doc(
            db,
            "users",
            user.uid
          );

        await updateDoc(
          userRef,
          {

            name:
              userData.name,

            subject:
              userData.subject,

            year:
              userData.year,

            studyHours:
              Number(
                userData.studyHours
              ),

            groupStudy:
              Number(
                userData.groupStudy
              ),

            consistency:
              Number(
                userData.consistency
              ),

            nightOwl:
              Number(
                userData.nightOwl
              ),

            competitive:
              Number(
                userData.competitive
              ),
          }
        );

        alert(
          "Profile Updated ✅"
        );

      } catch (error) {

        console.error(error);
      } finally {

        setSaving(false);
      }
    };

  const handleLogout =
    async () => {

      await signOut(auth);

      navigate("/login");
    };

  if (loading) {

    return (

      <div className="min-h-screen bg-black text-white flex items-center justify-center text-2xl">

        Loading Profile...

      </div>
    );
  }

  return (

    <div className="min-h-screen bg-black text-white px-4 py-6 pb-24">

      <div className="max-w-3xl mx-auto">

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

          <div className="flex flex-col items-center text-center">

            <div className="w-28 h-28 rounded-full bg-white text-black flex items-center justify-center text-4xl font-bold">

              {
                userData.name
                  ?.charAt(0)
                  ?.toUpperCase()
              }

            </div>

            <h1 className="text-4xl font-bold mt-5">

              {userData.name}

            </h1>

            <p className="text-zinc-400 mt-2">

              {userData.subject}

            </p>

            <p className="text-zinc-400">

              {userData.year}

            </p>

          </div>

          <div className="grid grid-cols-2 gap-4 mt-10">

            <div className="bg-black border border-zinc-800 rounded-2xl p-5 text-center">

              <h2 className="text-zinc-400">

                Total Matches

              </h2>

              <p className="text-4xl font-bold mt-3">

                {
                  userData
                    .likedUsers
                    ?.length || 0
                }

              </p>

            </div>

            <div className="bg-black border border-zinc-800 rounded-2xl p-5 text-center">

              <h2 className="text-zinc-400">

                Total Sessions

              </h2>

              <p className="text-4xl font-bold mt-3">

                {
                  userData
                    .sessions
                    ?.length || 0
                }

              </p>

            </div>

          </div>

          <div className="mt-10 space-y-6">

            <div>

              <label className="block mb-2">

                Name

              </label>

              <input
                type="text"
                value={userData.name}
                onChange={(e) =>
                  setUserData({

                    ...userData,

                    name:
                      e.target.value,
                  })
                }
                className="w-full p-4 rounded-xl bg-black border border-zinc-700 outline-none"
              />

            </div>

            <div>

              <label className="block mb-2">

                Subject

              </label>

              <input
                type="text"
                value={
                  userData.subject
                }
                onChange={(e) =>
                  setUserData({

                    ...userData,

                    subject:
                      e.target.value,
                  })
                }
                className="w-full p-4 rounded-xl bg-black border border-zinc-700 outline-none"
              />

            </div>

            <div>

              <label className="block mb-2">

                Year

              </label>

              <input
                type="text"
                value={
                  userData.year
                }
                onChange={(e) =>
                  setUserData({

                    ...userData,

                    year:
                      e.target.value,
                  })
                }
                className="w-full p-4 rounded-xl bg-black border border-zinc-700 outline-none"
              />

            </div>

          </div>

          <div className="grid grid-cols-2 gap-4 mt-10">

            <button
              onClick={handleSave}
              disabled={saving}
              className="bg-white text-black py-4 rounded-2xl font-bold hover:scale-[1.02] transition"
            >

              {saving
                ? "Saving..."
                : "Save Changes"}

            </button>

            <button
              onClick={
                handleLogout
              }
              className="bg-red-500 py-4 rounded-2xl font-bold"
            >
              Logout
            </button>

          </div>

        </div>

      </div>

      <BottomNav />

    </div>
  );
}

export default Profile;