import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

function Profile() {
  const { user } = useAuth();

  const [profile, setProfile] = useState({
    name: user.name,
    email: user.email,
    phone: "",
    skills: "React, JavaScript, Node.js",
    location: "Hyderabad"
  });

  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // In the real application this would be:
    // PATCH /api/users/:id

    setMessage("Profile updated successfully.");

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  return (
    <div>

      <h1>My Profile</h1>

      {message && (
        <div className="success-box">
          {message}
        </div>
      )}

      <form
        className="profile-form"
        onSubmit={handleSubmit}
      >

        <label>Name</label>

        <input
          name="name"
          value={profile.name}
          onChange={handleChange}
        />

        <label>Email</label>

        <input
          name="email"
          type="email"
          value={profile.email}
          onChange={handleChange}
        />

        <label>Phone</label>

        <input
          name="phone"
          value={profile.phone}
          onChange={handleChange}
          placeholder="Enter phone number"
        />

        <label>Skills</label>

        <input
          name="skills"
          value={profile.skills}
          onChange={handleChange}
        />

        <label>Location</label>

        <input
          name="location"
          value={profile.location}
          onChange={handleChange}
        />

        <button
          type="submit"
          className="primary-btn"
        >
          Update Profile
        </button>

      </form>

    </div>
  );
}

export default Profile;