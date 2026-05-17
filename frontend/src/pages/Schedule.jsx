import { useEffect, useState } from "react";

import Calendar from "react-calendar";

import "react-calendar/dist/Calendar.css";

import "../calendar.css";

import {
  auth,
  db,
} from "../firebase";

import {
  doc,
  getDoc,
  updateDoc,
} from "firebase/firestore";

import BottomNav from "../components/BottomNav";

function Schedule() {

  const [date, setDate] =
    useState(new Date());

  const [sessions, setSessions] =
    useState([]);

  const [showModal,
    setShowModal] =
    useState(false);

  const [sessionData,
    setSessionData] =
    useState({

      title: "",

      time: "",

      partner: "",
    });

  useEffect(() => {

    fetchSessions();

  }, []);

  const fetchSessions =
    async () => {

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

          setSessions(
            userSnap.data()
              .sessions || []
          );
        }

      } catch (error) {

        console.error(error);
      }
    };

  const handleAddSession =
    async () => {

      if (
        !sessionData.title.trim()
      )
        return;

      try {

        const user =
          auth.currentUser;

        if (!user) return;

        const formattedDate =
          date
            .toISOString()
            .split("T")[0];

        const updatedSessions =
          [
            ...sessions,

            {

              date:
                formattedDate,

              title:
                sessionData.title,

              time:
                sessionData.time,

              partner:
                sessionData.partner,
            },
          ];

        const userRef =
          doc(
            db,
            "users",
            user.uid
          );

        await updateDoc(
          userRef,
          {
            sessions:
              updatedSessions,
          }
        );

        setSessions(
          updatedSessions
        );

        setSessionData({

          title: "",

          time: "",

          partner: "",
        });

        setShowModal(false);

      } catch (error) {

        console.error(error);
      }
    };

  const handleDelete =
    async (index) => {

      try {

        const updated =
          sessions.filter(
            (_, i) =>
              i !== index
          );

        const userRef =
          doc(
            db,
            "users",
            auth.currentUser.uid
          );

        await updateDoc(
          userRef,
          {
            sessions:
              updated,
          }
        );

        setSessions(updated);

      } catch (error) {

        console.error(error);
      }
    };

  const selectedDate =
    date
      .toISOString()
      .split("T")[0];

  const filteredSessions =
    sessions.filter(
      (session) =>
        session.date ===
        selectedDate
    );

  return (

    <div className="min-h-screen bg-black text-white px-4 py-8 pb-24">

      <div className="max-w-5xl mx-auto">

        <div className="mb-8">

          <h1 className="text-5xl font-bold">

            Schedule

          </h1>

          <p className="text-zinc-400 mt-2">

            Plan your study sessions

          </p>

        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">

          <Calendar
            onChange={setDate}
            value={date}

            tileContent={({
              date,
              view,
            }) => {

              if (
                view ===
                "month"
              ) {

                const formatted =
                  date
                    .toISOString()
                    .split("T")[0];

                const hasSession =
                  sessions.some(
                    (
                      session
                    ) =>
                      session.date ===
                      formatted
                  );

                return hasSession ? (

                  <div className="session-dot" />

                ) : null;
              }
            }}
          />

        </div>

        <div className="flex items-center justify-between mt-10">

          <h2 className="text-3xl font-bold">

            Sessions on{" "}
            {selectedDate}

          </h2>

          <button
            onClick={() =>
              setShowModal(
                true
              )
            }
            className="bg-white text-black w-16 h-16 rounded-full text-4xl font-bold hover:scale-105 transition"
          >
            +
          </button>

        </div>

        <div className="mt-6 space-y-4">

          {filteredSessions.length ===
          0 ? (

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10 text-center text-zinc-400">

              No sessions scheduled for this date.

            </div>

          ) : (

            filteredSessions.map(
              (
                session,
                index
              ) => (

                <div
                  key={index}
                  className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 flex items-center justify-between"
                >

                  <div>

                    <h3 className="text-2xl font-semibold">

                      {
                        session.title
                      }

                    </h3>

                    <p className="text-zinc-400 mt-2">

                      ⏰ {
                        session.time
                      }

                    </p>

                    <p className="text-zinc-400">

                      👥 {
                        session.partner
                      }

                    </p>

                  </div>

                  <button
                    onClick={() =>
                      handleDelete(
                        index
                      )
                    }
                    className="bg-red-500 px-5 py-2 rounded-xl font-bold"
                  >
                    Delete
                  </button>

                </div>
              )
            )
          )}

        </div>

      </div>

      {showModal && (

        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 w-full max-w-md">

            <h2 className="text-3xl font-bold mb-6">

              Add Session

            </h2>

            <div className="space-y-4">

              <input
                type="text"
                placeholder="Session Title"
                value={
                  sessionData.title
                }
                onChange={(e) =>
                  setSessionData({

                    ...sessionData,

                    title:
                      e.target.value,
                  })
                }
                className="w-full p-4 rounded-2xl bg-black border border-zinc-700 outline-none"
              />

              <input
                type="time"
                value={
                  sessionData.time
                }
                onChange={(e) =>
                  setSessionData({

                    ...sessionData,

                    time:
                      e.target.value,
                  })
                }
                className="w-full p-4 rounded-2xl bg-black border border-zinc-700 outline-none"
              />

              <input
                type="text"
                placeholder="Study Partner"
                value={
                  sessionData.partner
                }
                onChange={(e) =>
                  setSessionData({

                    ...sessionData,

                    partner:
                      e.target.value,
                  })
                }
                className="w-full p-4 rounded-2xl bg-black border border-zinc-700 outline-none"
              />

            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">

              <button
                onClick={() =>
                  setShowModal(
                    false
                  )
                }
                className="bg-zinc-800 py-4 rounded-2xl font-bold"
              >
                Cancel
              </button>

              <button
                onClick={
                  handleAddSession
                }
                className="bg-white text-black py-4 rounded-2xl font-bold"
              >
                Add
              </button>

            </div>

          </div>

        </div>
      )}

      <BottomNav />

    </div>
  );
}

export default Schedule;