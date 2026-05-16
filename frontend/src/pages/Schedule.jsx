import { useEffect, useState } from "react";

import { auth, db } from "../firebase";

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
} from "firebase/firestore";

import { useParams } from "react-router-dom";

import Calendar from "react-calendar";

import "react-calendar/dist/Calendar.css";

import "../calendar.css";

function Schedule() {
  const { uid } = useParams();

  const [selectedDate, setSelectedDate] =
    useState(new Date());

  const [sessions, setSessions] = useState([]);

  const [showModal, setShowModal] =
    useState(false);

  const [title, setTitle] = useState("");

  const [time, setTime] = useState("");

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    const snapshot = await getDocs(
      collection(db, "sessions")
    );

    const fetchedSessions = [];

    snapshot.forEach((docItem) => {
      fetchedSessions.push({
        id: docItem.id,
        ...docItem.data(),
      });
    });

    setSessions(fetchedSessions);
  };

  const formatDate = (date) => {
    return date.toISOString().split("T")[0];
  };

  const createSession = async () => {
    if (!title || !time) {
      alert("Please fill all fields");
      return;
    }

    const selectedFormattedDate =
      formatDate(selectedDate);

    let conflictFound = false;

    sessions.forEach((session) => {
      if (
        session.host === auth.currentUser.uid &&
        session.date === selectedFormattedDate &&
        session.time === time
      ) {
        conflictFound = true;
      }
    });

    if (conflictFound) {
      alert("⚠️ Time slot already booked!");
      return;
    }

    await addDoc(collection(db, "sessions"), {
      title,
      date: selectedFormattedDate,
      time,
      host: auth.currentUser.uid,
      participant: uid,
      createdAt: new Date(),
    });

    alert("✅ Session Scheduled!");

    setTitle("");
    setTime("");

    fetchSessions();
  };

  const deleteSession = async (sessionId) => {
    await deleteDoc(doc(db, "sessions", sessionId));

    fetchSessions();
  };

  const selectedDateSessions = sessions.filter(
    (session) =>
      session.date === formatDate(selectedDate)
  );

  return (
    <div className="min-h-screen bg-black text-white p-5 flex flex-col items-center">

      <h1 className="text-4xl font-bold mb-8 text-center">
        Study Scheduler
      </h1>

      <div className="bg-zinc-900 p-5 rounded-3xl shadow-2xl w-full max-w-md">

        <Calendar
          onChange={(date) => {
            setSelectedDate(date);
            setShowModal(true);
          }}

          value={selectedDate}

          className="w-full border-none rounded-2xl p-3"

          tileContent={({ date, view }) => {
            if (view === "month") {
              const hasSession = sessions.some(
                (session) =>
                  session.date === formatDate(date)
              );

              return hasSession ? (
                <div className="flex justify-center mt-1">
                  <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                </div>
              ) : null;
            }
          }}
        />
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-5 z-50">

          <div className="bg-zinc-900 w-full max-w-md rounded-3xl p-6 flex flex-col gap-5 shadow-2xl">

            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">
                {formatDate(selectedDate)}
              </h2>

              <button
                onClick={() =>
                  setShowModal(false)
                }
                className="text-gray-400 text-xl"
              >
                ✕
              </button>
            </div>

            <div className="flex flex-col gap-3 max-h-60 overflow-y-auto">

              {selectedDateSessions.length > 0 ? (
                selectedDateSessions.map(
                  (session) => (
                    <div
                      key={session.id}
                      className="bg-zinc-800 p-4 rounded-2xl flex flex-col gap-2"
                    >
                      <div className="flex justify-between items-center">

                        <div>
                          <p className="font-bold text-lg">
                            {session.title}
                          </p>

                          <p className="text-gray-400">
                            {session.time}
                          </p>
                        </div>

                        <button
                          onClick={() =>
                            deleteSession(
                              session.id
                            )
                          }
                          className="bg-red-500 px-3 py-2 rounded-full text-sm font-bold"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  )
                )
              ) : (
                <p className="text-gray-400 text-center">
                  No sessions scheduled
                </p>
              )}
            </div>

            <div className="flex flex-col gap-3">

              <input
                type="text"
                placeholder="Session Title"
                value={title}
                onChange={(e) =>
                  setTitle(e.target.value)
                }
                className="p-4 rounded-2xl bg-zinc-800 outline-none"
              />

              <input
                type="time"
                value={time}
                onChange={(e) =>
                  setTime(e.target.value)
                }
                className="p-4 rounded-2xl bg-zinc-800 outline-none"
              />

              <button
                onClick={createSession}
                className="bg-green-500 py-4 rounded-2xl font-bold text-lg"
              >
                Add Session
              </button>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Schedule;