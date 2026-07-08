import { useState } from "react";

function MyCourses() {
  const [registrations, setRegistrations] = useState(
    JSON.parse(localStorage.getItem("registrations")) || [],
  );

  const deleteRegistration = (indexToDelete) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this registration?",
    );
    if (!confirmed) {
      return;
    }

    const updatedRegistrations = registrations.filter(
      (_, index) => index !== indexToDelete,
    );

    setRegistrations(updatedRegistrations);

    localStorage.setItem("registrations", JSON.stringify(updatedRegistrations));
  };
  return (
    <div className="my-courses-container">
      <h2>My Registered Courses ({registrations.length}) </h2>

      {registrations.length === 0 ? (
        <p className="empty-message">No courses registered yet.</p>
      ) : (
        registrations.map((student, index) => (
          <div className="student-card" key={index}>
            <h3>{student.name}</h3>
            <p>{student.email}</p>
            <p>{student.course}</p>
            <button
              onClick={() => deleteRegistration(index)}
              className="delete-btn"
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default MyCourses;
