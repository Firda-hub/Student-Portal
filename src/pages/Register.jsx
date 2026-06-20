import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const location = useLocation();

  const selectedCourse = location.state?.selectedCourse || "";

  const [course, setCourse] = useState("selectedCourse");

  const [successMessage, setSuccessMessage] = useState("");

  const [registrations, setRegistrations] = useState(() => {
    const savedRegistrations = localStorage.getItem("registrations");

    return savedRegistrations ? JSON.parse(savedRegistrations) : [];
  });

  useEffect(() => {
    localStorage.setItem("registrations", JSON.stringify(registrations));
  }, [registrations]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name === "" || email === "" || course === "") {
      alert("Please fill in all fields.");
      return;
    }

    const newRegistration = {
      name,
      email,
      course,
    };

    setRegistrations([...registrations, newRegistration]);

    setSuccessMessage("Registration Successful");

    setName("");
    setEmail("");
    setCourse("");
  };

  return (
    <div className="register-container">
      <h2>Student Course Registration</h2>

      {successMessage && (
    <p className="success-message">
        {successMessage}
    </p>
)}

     

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <br />
          <input
            className="form-input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <br />

        <div>
          <label>Email:</label>
          <br />
          <input
            className="form-input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <br />

        <div>
          <label>Course:</label>
          <br />

          <select
            className="form-input"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          >
            <option value="">Select a Course</option>
            <option value="React Development">React Development</option>
            <option value="UI/UX Design">UI/UX Design</option>
            <option value="Backend Development">Backend Development</option>
            <option value="Mobile App Development">
              Mobile App Development
            </option>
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
