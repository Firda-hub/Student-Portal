import { useNavigate } from "react-router-dom";


function CourseCard(props) {
  const navigate = useNavigate();
  
  const handleRegister = () => {
    (navigate("/register"),
      {
        state: {
          selectedCourse: props.title,
        },
      });
  };

  return (
    <div className="course-card">
      <h3>{props.title}</h3>
      <p>{props.duration}</p>

      <button className="course-btn" onClick={handleRegister}>
        Register Now
      </button>
    </div>
  );
}

export default CourseCard;
