import Card from "./Card";
import React, { useState } from "react";

const Cards = (props) => {
  const { courses, category } = props;

  const [likedCourses, setLikedCourses] = useState([]);

  function getCourses() {
    // 🛡️ Safety check
    if (!courses) return [];

    if (category === "All") {
      let allCourses = [];

      Object.values(courses).forEach((array) => {
        array.forEach((course) => {
          allCourses.push(course);
        });
      });

      return allCourses;
    }

    // 🛡️ fallback
    return courses[category] || [];
  }

  return (
    <div className="flex flex-wrap justify-center gap-4 mb-4">
      {
        getCourses().map((course) => (
          <Card
            key={course.id}   // ✅ FIXED
            course={course}
            likedCourses={likedCourses}
            setLikedCourses={setLikedCourses}
          />
        ))
      }
    </div>
  );
};

export default Cards;