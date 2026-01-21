import React from "react";
import Navbar from "../Components/Navbar";
import {
  useGetCourseData,
  useIsProductInCart,
  useIsProductInWishlist,
} from "../Hooks";
import { useParams } from "react-router-dom";
import {
  Star,
  CheckCircle,
  Globe,
  Calendar,
  Heart,
  ShoppingCart,
} from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import {
  addToCart,
  removeFromCart,
  addToWishlist,
  removeFromWishlist,
} from "../Store/appSlice";

const Course = () => {
  const dispatch = useDispatch();
  const cartData = useSelector((store) => store.app.cart);

  const allCourseData = useGetCourseData();
  const { id: courseId } = useParams();

  const isCourseInCart = useIsProductInCart(courseId);
  const isCourseInWishlist = useIsProductInWishlist(courseId);

  const handleAddToCart = (courseData) => {
    if (isCourseInCart) {
      dispatch(removeFromCart(courseData));
    } else {
      dispatch(addToCart(courseData));
    }
  };

  const handleAddToWishlist = (courseData) => {
    if (isCourseInWishlist) {
      dispatch(removeFromWishlist(courseData));
    } else {
      dispatch(addToWishlist(courseData));
    }
  };

  const courseData = allCourseData.find((data) => data.id == courseId);

  if (!courseData) {
    return <div className="p-16 text-center text-gray-500">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navbar />

      <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white">
        <div className="mx-auto max-w-7xl grid gap-10 px-6 py-14 md:grid-cols-3">
          <div className="md:col-span-2">
            <h1 className="mb-5 text-3xl font-semibold tracking-tight md:text-4xl">
              {courseData.title}
            </h1>

            <p className="mb-6 text-lg text-gray-300">
              {courseData.description}
            </p>

            <div className="mb-6 flex flex-wrap items-center gap-4 text-sm">
              <div className="flex items-center gap-1 font-semibold text-yellow-400">
                {courseData.rating}
                <Star size={16} fill="currentColor" />
              </div>
              <span className="font-medium text-blue-400">
                ({courseData.studentsEnrolled} students)
              </span>
              <span className="text-gray-300">
                Created by{" "}
                <span className="underline text-blue-300">
                  {courseData.instructor}
                </span>
              </span>
            </div>

            <div className="flex flex-wrap gap-5 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                {courseData.lastUpdated}
              </div>
              <div className="flex items-center gap-2">
                <Globe size={16} />
                {courseData.language}
              </div>
            </div>
          </div>

          <div className="self-start rounded-2xl bg-white p-6 text-gray-900 shadow-2xl">
            <div className="mb-5 flex aspect-video items-center justify-center overflow-hidden rounded-xl bg-gray-100">
              <img
                src={courseData.image}
                alt={courseData.title}
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <div className="mb-5 text-3xl font-bold text-gray-900">
              ₹{courseData.price}
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => handleAddToCart(courseData)}
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 py-3 font-semibold text-white shadow-md transition-all hover:shadow-lg hover:from-indigo-700 hover:to-blue-700"
              >
                <ShoppingCart size={20} />
                {isCourseInCart ? "Remove from Cart" : "Add to Cart"}
              </button>

              <button
                onClick={() => handleAddToWishlist(courseData)}
                className="flex items-center justify-center gap-2 rounded-xl border border-gray-900 py-3 font-semibold transition hover:bg-gray-50"
              >
                <Heart size={20} />
                {isCourseInWishlist
                  ? "Remove from Wishlist"
                  : "Add to Wishlist"}
              </button>
            </div>

            <p className="mt-4 text-center text-xs text-gray-500">
              30-Day Money-Back Guarantee
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl grid gap-10 px-6 py-12 md:grid-cols-3">
        <div className="md:col-span-2">
          <div className="mb-10 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
            <h2 className="mb-6 text-2xl font-semibold text-gray-900">
              What you'll learn
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              {courseData.whatYouWillLearn.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 text-sm text-gray-700"
                >
                  <CheckCircle
                    size={18}
                    className="shrink-0 text-green-600"
                  />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-3 text-2xl font-semibold text-gray-900">
              Prerequisites
            </h2>
            <ul className="ml-5 list-disc space-y-1 text-gray-700">
              {courseData.prerequisites.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Course;
