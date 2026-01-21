import React, { useState } from "react";
import { Star, User } from "lucide-react";
import { useGetCourseData } from "../Hooks";
import { Link } from "react-router-dom";

const blockedKeywords = [
  "ui/ux",
  "redux",
  "ethical",
  "sql",
  "rust",
  "typescript",
  "unreal",
  "excel",
  "go ",
  "golang",
  "digital marketing",
  "marketing masterclass",
];

const isValidCourse = (course) => {
  if (!course?.image) return false;
  if (course.image.match(/\.(mp4|webm|ogg)$/i)) return false;

  const title = course.title?.toLowerCase() || "";
  return !blockedKeywords.some((key) => title.includes(key));
};

const ProductGrid = () => {
  const courseData = useGetCourseData();
  const safeCourses = courseData?.filter(isValidCourse) || [];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white px-8 py-12">
      <h2 className="mb-10 text-3xl font-semibold tracking-tight text-gray-900">
        Explore Courses
      </h2>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {safeCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;

const CourseCard = ({ course }) => {
  const [hide, setHide] = useState(false);

  if (hide) return null;

  return (
    <Link
      to={`/course/${course.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
    >
      <div className="flex h-[190px] w-full items-center justify-center bg-gray-100 px-4 relative">
        <img
          src={course.image}
          alt={course.title}
          loading="lazy"
          className="max-h-[160px] w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
          onError={() => setHide(true)}
        />

        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-blue-600 backdrop-blur">
          {course.category}
        </span>
      </div>

      <div className="flex flex-grow flex-col p-5">
        <h3 className="mb-3 line-clamp-2 text-base font-semibold leading-snug text-gray-900">
          {course.title}
        </h3>

        <div className="mb-3 flex items-center gap-2 text-sm text-gray-500">
          <User size={14} />
          <span>{course.instructor}</span>
        </div>

        <div className="mb-5 flex items-center gap-1 text-sm font-semibold text-yellow-500">
          <span>{course.rating}</span>
          <Star size={14} fill="currentColor" />
          <span className="ml-1 font-normal text-gray-400">
            ({course.studentsEnrolled})
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between">
          <span className="text-2xl font-bold text-gray-900">
            ₹{course.price}
          </span>
          <span className="rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2 text-sm font-medium text-white shadow-md transition-all duration-300 hover:shadow-lg">
            Explore
          </span>
        </div>
      </div>
    </Link>
  );
};
