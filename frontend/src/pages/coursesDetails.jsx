import { useParams } from "react-router-dom";
import courses from "../data/courses";

function CourseDetails() {
  const { id } = useParams();

  const course = courses.find(
    (item) => item.id === Number(id)
  );

  if (!course) {
    return <h2>Course not found</h2>;
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">
        {course.title}
      </h1>

      <p>{course.description}</p>

      {course.videos.map((video, index) => (
        <div key={index} className="my-6">
          <h2 className="font-bold mb-3">
            {video.title}
          </h2>

          <iframe
            width="100%"
            height="400"
            src={`https://www.youtube.com/embed/${video.videoId}`}
            title={video.title}
            allowFullScreen
          />
        </div>
      ))}
    </div>
  );
}

export default CourseDetails;