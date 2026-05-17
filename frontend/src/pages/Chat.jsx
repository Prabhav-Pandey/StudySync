import { useEffect, useState, useRef } from "react";

import {
  auth,
  db,
} from "../firebase";

import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";

import {
  useParams,
} from "react-router-dom";

import BottomNav from "../components/BottomNav";

function Chat() {

  const { id } = useParams();

  const [message, setMessage] =
    useState("");

  const [messages, setMessages] =
    useState([]);

  const messagesEndRef =
    useRef(null);

  useEffect(() => {

    const chatId =
      [auth.currentUser.uid, id]
        .sort()
        .join("_");

    const messagesRef =
      collection(
        db,
        "chats",
        chatId,
        "messages"
      );

    const q = query(
      messagesRef,
      orderBy(
        "createdAt",
        "asc"
      )
    );

    const unsubscribe =
      onSnapshot(
        q,
        (snapshot) => {

          const loadedMessages =
            snapshot.docs.map(
              (doc) => ({
                id: doc.id,
                ...doc.data(),
              })
            );

          setMessages(
            loadedMessages
          );
        }
      );

    return () =>
      unsubscribe();

  }, [id]);

  useEffect(() => {

    messagesEndRef.current
      ?.scrollIntoView({
        behavior: "smooth",
      });

  }, [messages]);

  const sendMessage =
    async () => {

      if (
        message.trim() === ""
      )
        return;

      try {

        const chatId =
          [
            auth.currentUser.uid,
            id,
          ]
            .sort()
            .join("_");

        await addDoc(

          collection(
            db,
            "chats",
            chatId,
            "messages"
          ),

          {

            text: message,

            sender:
              auth.currentUser.uid,

            createdAt:
              serverTimestamp(),
          }
        );

        setMessage("");

      } catch (error) {

        console.error(error);
      }
    };

  return (

    <div className="min-h-screen bg-black text-white flex flex-col pb-24">

      <div className="p-5 border-b border-zinc-800">

        <h1 className="text-3xl font-bold">

          Study Chat

        </h1>

      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">

        {messages.map(
          (msg) => {

            const isMine =
              msg.sender ===
              auth.currentUser.uid;

            return (

              <div
                key={msg.id}
                className={`flex ${
                  isMine
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                <div
                  className={`max-w-[80%] px-5 py-3 rounded-3xl ${
                    isMine

                      ? "bg-white text-black"

                      : "bg-zinc-800 text-white"
                  }`}
                >

                  <p className="break-words">

                    {msg.text}

                  </p>

                </div>

              </div>
            );
          }
        )}

        <div ref={messagesEndRef} />

      </div>

      <div className="p-4 border-t border-zinc-800 bg-black">

        <div className="flex gap-3">

          <input
            type="text"
            placeholder="Type a message..."
            value={message}
            onChange={(e) =>
              setMessage(
                e.target.value
              )
            }

            onKeyDown={(e) => {

              if (
                e.key === "Enter"
              ) {

                sendMessage();
              }
            }}

            className="flex-1 p-4 rounded-2xl bg-zinc-900 border border-zinc-700 outline-none"
          />

          <button
            onClick={
              sendMessage
            }
            className="bg-white text-black px-6 rounded-2xl font-bold"
          >
            Send
          </button>

        </div>

      </div>

      <BottomNav />

    </div>
  );
}

export default Chat;