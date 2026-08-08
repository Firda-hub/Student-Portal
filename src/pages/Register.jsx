import { useState } from "react";
import { useLocation } from "react-router-dom";
import { registerCourse, loginUser } from "../services/api";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const location = useLocation();

  const selectedCourse = location.state?.selectedCourse || "";

  const [course, setCourse] = useState(selectedCourse);
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password || !course) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      // Verify the user's account
      const user = await loginUser(email, password);

      // Create course registration using the verified user's information
      const registration = {
        user_id: user.id,
        name: user.name,
        email: user.email,
        course: course,
      };

      await registerCourse(registration);

      setSuccessMessage("Course registered successfully!");

      setEmail("");
      setPassword("");
      setCourse("");
    } catch (error) {
      console.error("Registration error:", error);
      alert(error.message);
    }
  };

  return (
    <div className="register-container">
      <h2>Student Course Registration</h2>

      {successMessage && <p className="success-message">{successMessage}</p>}

      <form onSubmit={handleSubmit}>
        {/* Email */}
        <div className="form-group">
          <input
            className="form-input"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Password */}
        <div className="form-group password-container">
          <input
            className="form-input"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <span
            className="password-eye"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        {/* Course */}
        <div className="form-group">
          <select
            className="form-input"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          >
            <option value="">Select a Course</option>
            <option value="Frontend Development">Frontend Development</option>
            <option value="UI/UX Design">UI/UX Design</option>
            <option value="Backend Development">Backend Development</option>
            <option value="Data Analytics">Data Analytics</option>
          </select>
        </div>

        <button className="register-btn" type="submit">
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;
