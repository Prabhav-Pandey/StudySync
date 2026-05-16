import { useState } from "react";
import { auth, db } from "../firebase";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function Onboarding() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    course: "",
    year: "",
    studyHours: 5,
    groupStudy: 5,
    consistency: 5,
    nightOwl: 5,
    competitive: 5,
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await setDoc(doc(db, "users", auth.currentUser.uid), {
        uid: auth.currentUser.uid,
        email: auth.currentUser.email,
        ...formData,
      });

      alert("Profile saved successfully!");

      navigate("/dashboard");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex justify-center items-center p-5">
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 p-8 rounded-2xl w-full max-w-xl flex flex-col gap-6"
      >
        <h1 className="text-4xl font-bold text-center">
          Complete Your Profile
        </h1>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          className="p-3 rounded-lg bg-zinc-800"
          onChange={handleChange}
        />

        <input
          type="text"
          name="course"
          placeholder="Course"
          className="p-3 rounded-lg bg-zinc-800"
          onChange={handleChange}
        />

        <input
          type="text"
          name="year"
          placeholder="Year"
          className="p-3 rounded-lg bg-zinc-800"
          onChange={handleChange}
        />

        {/* Study Hours */}
        <div>
          <label className="flex justify-between mb-1">
            <span>Study Hours Per Day</span>
            <span>{formData.studyHours}</span>
          </label>

          <input
            type="range"
            min="1"
            max="12"
            name="studyHours"
            value={formData.studyHours}
            onChange={handleChange}
            className="w-full accent-white"
          />
        </div>

        {/* Group Study */}
        <div>
          <label className="flex justify-between mb-1">
            <span>Group Study Preference</span>
            <span>{formData.groupStudy}</span>
          </label>

          <input
            type="range"
            min="1"
            max="10"
            name="groupStudy"
            value={formData.groupStudy}
            onChange={handleChange}
            className="w-full accent-white"
          />
        </div>

        {/* Consistency */}
        <div>
          <label className="flex justify-between mb-1">
            <span>Consistency Level</span>
            <span>{formData.consistency}</span>
          </label>

          <input
            type="range"
            min="1"
            max="10"
            name="consistency"
            value={formData.consistency}
            onChange={handleChange}
            className="w-full accent-white"
          />
        </div>

        {/* Night Owl */}
        <div>
          <label className="flex justify-between mb-1">
            <span>Night Owl Level</span>
            <span>{formData.nightOwl}</span>
          </label>

          <input
            type="range"
            min="1"
            max="10"
            name="nightOwl"
            value={formData.nightOwl}
            onChange={handleChange}
            className="w-full accent-white"
          />
        </div>

        {/* Competitive */}
        <div>
          <label className="flex justify-between mb-1">
            <span>Competitive Nature</span>
            <span>{formData.competitive}</span>
          </label>

          <input
            type="range"
            min="1"
            max="10"
            name="competitive"
            value={formData.competitive}
            onChange={handleChange}
            className="w-full accent-white"
          />
        </div>

        <button className="bg-white text-black p-3 rounded-lg font-bold hover:bg-gray-200 transition">
          Save Profile
        </button>
      </form>
    </div>
  );
}

export default Onboarding;