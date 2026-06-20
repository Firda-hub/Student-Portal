import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Student Course Registration Portal</h1>

        <p>
          Welcome to the Student Course Registration Portal. This application
          allows students to browse available courses, register for courses, and
          manage their registrations easily.
        </p>

        <button className="home-btn" onClick={() => navigate("/register")}>
          Get Started
        </button>
      </div>
    </div>
  );
}

export default Home;
