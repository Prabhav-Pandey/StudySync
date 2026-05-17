import { useState } from "react";

import {
  auth,
  db,
} from "../firebase";

import {
  doc,
  setDoc,
} from "firebase/firestore";

import {
  useNavigate,
} from "react-router-dom";

function Onboarding() {

  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(false);

  const [formData, setFormData] =
    useState({

      name: "",

      year: "",

      subject: "",

      studyHours: 5,

      groupStudy: 5,

      consistency: 5,

      nightOwl: 5,

      competitive: 5,
    });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (
    e
  ) => {

    e.preventDefault();

    try {

      setLoading(true);

      const user =
        auth.currentUser;

      if (!user) return;

      await setDoc(
        doc(
          db,
          "users",
          user.uid
        ),

        {

          uid: user.uid,

          email: user.email,

          name: formData.name,

          year: formData.year,

          subject:
            formData.subject,

          studyHours:
            Number(
              formData.studyHours
            ),

          groupStudy:
            Number(
              formData.groupStudy
            ),

          consistency:
            Number(
              formData.consistency
            ),

          nightOwl:
            Number(
              formData.nightOwl
            ),

          competitive:
            Number(
              formData.competitive
            ),

          sessions: [],

          profileCompleted: true,
        }
      );

      navigate("/dashboard");

    } catch (error) {

      alert(error.message);

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-2xl bg-zinc-900 rounded-3xl p-8 border border-zinc-800">

        <h1 className="text-4xl font-bold text-center">

          Complete Your Profile

        </h1>

        <p className="text-zinc-400 text-center mt-2 mb-10">

          AI will match you with compatible study partners

        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-8"
        >

          <div>

            <label className="block mb-2 text-lg">

              Name

            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={
                handleChange
              }
              required
              className="w-full p-4 rounded-xl bg-black border border-zinc-700 outline-none"
            />

          </div>

          <div>

            <label className="block mb-2 text-lg">

              Year

            </label>

            <input
              type="text"
              name="year"
              placeholder="Example: 2nd Year"
              value={formData.year}
              onChange={
                handleChange
              }
              required
              className="w-full p-4 rounded-xl bg-black border border-zinc-700 outline-none"
            />

          </div>

          <div>

            <label className="block mb-2 text-lg">

              What Are You Studying?

            </label>

            <input
              type="text"
              name="subject"
              placeholder="Example: Computer Science"
              value={
                formData.subject
              }
              onChange={
                handleChange
              }
              required
              className="w-full p-4 rounded-xl bg-black border border-zinc-700 outline-none"
            />

          </div>

          <div>

            <div className="flex justify-between mb-2">

              <label>
                Study Hours
              </label>

              <span>
                {
                  formData.studyHours
                }
              </span>

            </div>

            <input
              type="range"
              min="1"
              max="12"
              name="studyHours"
              value={
                formData.studyHours
              }
              onChange={
                handleChange
              }
              className="w-full accent-red-500"
            />

          </div>

          <div>

            <div className="flex justify-between mb-2">

              <label>
                Group Study Preference
              </label>

              <span>
                {
                  formData.groupStudy
                }
              </span>

            </div>

            <input
              type="range"
              min="1"
              max="10"
              name="groupStudy"
              value={
                formData.groupStudy
              }
              onChange={
                handleChange
              }
              className="w-full accent-red-500"
            />

          </div>

          <div>

            <div className="flex justify-between mb-2">

              <label>
                Consistency Level
              </label>

              <span>
                {
                  formData.consistency
                }
              </span>

            </div>

            <input
              type="range"
              min="1"
              max="10"
              name="consistency"
              value={
                formData.consistency
              }
              onChange={
                handleChange
              }
              className="w-full accent-red-500"
            />

          </div>

          <div>

            <div className="flex justify-between mb-2">

              <label>
                Night Owl Level
              </label>

              <span>
                {
                  formData.nightOwl
                }
              </span>

            </div>

            <input
              type="range"
              min="1"
              max="10"
              name="nightOwl"
              value={
                formData.nightOwl
              }
              onChange={
                handleChange
              }
              className="w-full accent-red-500"
            />

          </div>

          <div>

            <div className="flex justify-between mb-2">

              <label>
                Competitive Nature
              </label>

              <span>
                {
                  formData.competitive
                }
              </span>

            </div>

            <input
              type="range"
              min="1"
              max="10"
              name="competitive"
              value={
                formData.competitive
              }
              onChange={
                handleChange
              }
              className="w-full accent-red-500"
            />

          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-white text-black py-4 rounded-xl font-bold hover:scale-[1.02] transition"
          >

            {loading
              ? "Saving..."
              : "Continue"}

          </button>

        </form>

      </div>

    </div>
  );
}

export default Onboarding;