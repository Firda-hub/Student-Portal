import { useState } from "react";
import CourseCard from "../components/CourseCard";

function Courses() {
  const [courses] = useState([
    {
      id: 1,
      title: "React Development",
      duration: "8 Weeks",
    },
    {
      id: 2,
      title: "UI/UX Design",
      duration: "6 Weeks",
    },
    {
      id: 3,
      title: "Backend Development",
      duration: "10 Weeks",
    },
    {
      id: 4,
      title: "Mobile App Development",
      duration: "12 Weeks",
    },
  ]);
  const [search, setSearch] = useState("");

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div>
      <h2 className="courses-title">
        Available Courses ({filteredCourses.length}){" "}
      </h2>
      <div className="search-container">
        <input
          className="search-input"
          type="text"
          placeholder="Search courses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredCourses.length > 0 ? (
        filteredCourses.map((course) => (
          <CourseCard
            key={course.id}
            title={course.title}
            duration={course.duration}
          />
        ))
      ) : (
        <p className="no-courses">No courses found.</p>
      )}
    </div>
  );
}

export default Courses;
