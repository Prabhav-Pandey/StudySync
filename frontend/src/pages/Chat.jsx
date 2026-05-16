import { useEffect, useState } from "react";

import { auth, db } from "../firebase";

import {
  addDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore";

import { useParams } from "react-router-dom";

function Chat() {
  const { uid } = useParams();

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const chatId =
    auth.currentUser.uid > uid
      ? auth.currentUser.uid + uid
      : uid + auth.currentUser.uid;

  useEffect(() => {
    const q = query(
      collection(db, "chats", chatId, "messages"),
      orderBy("createdAt")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedMessages = [];

      snapshot.forEach((doc) => {
        fetchedMessages.push(doc.data());
      });

      setMessages(fetchedMessages);
    });

    return () => unsubscribe();
  }, []);

  const sendMessage = async () => {
    if (!message.trim()) return;

    await addDoc(
      collection(db, "chats", chatId, "messages"),
      {
        text: message,
        sender: auth.currentUser.uid,
        createdAt: new Date(),
      }
    );

    setMessage("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <div className="p-5 border-b border-zinc-800 text-2xl font-bold">
        Study Chat
      </div>

      <div className="flex-1 p-5 flex flex-col gap-3 overflow-y-auto">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`max-w-[75%] p-3 rounded-2xl ${
              msg.sender === auth.currentUser.uid
                ? "bg-green-500 self-end"
                : "bg-zinc-800 self-start"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div className="p-4 flex gap-3 border-t border-zinc-800">
        <input
          type="text"
          placeholder="Type a message..."
          value={message}
          onChange={(e) =>
            setMessage(e.target.value)
          }
          onKeyDown={handleKeyPress}
          className="flex-1 p-3 rounded-full bg-zinc-900 outline-none"
        />

        <button
          onClick={sendMessage}
          className="bg-green-500 px-5 rounded-full font-bold"
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default Chat;