import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Helmet } from "react-helmet-async";
import { FaArrowLeft, FaEnvelope, FaUsers, FaBook } from "react-icons/fa";
import Container from "../../components/Container/Container";
import ClassesCard from "../../components/ClassesCard/ClassesCard";
import StarRating from "../../components/StarRating/StarRating";
import { DetailsSkeleton } from "../../components/Skeletons/Skeletons";
import { API_BASE_URL } from "../../config/api";
import {
  DEFAULT_INSTRUCTOR_IMAGE,
  handleImageError,
} from "../../utils/imageFallback";

const InstructorProfile = () => {
  const { email } = useParams();
  const decodedEmail = decodeURIComponent(email || "");

  const {
    data: profile,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["instructorProfile", decodedEmail],
    queryFn: async () => {
      const res = await axios.get(
        `${API_BASE_URL}/instructors/${encodeURIComponent(decodedEmail)}`
      );
      return res.data;
    },
  });

  if (isPending) {
    return (
      <div className="pt-20">
        <DetailsSkeleton />
      </div>
    );
  }

  if (isError || !profile) {
    return (
      <div className="pt-28 pb-20 text-center space-y-4">
        <h2 className="font-display text-3xl font-bold">
          Instructor not found
        </h2>
        <Link to="/instructors" className="btn btn-primary rounded-full">
          Back to Instructors
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20">
      <Helmet>
        <title>{profile.name} | RhythmVerse Instructor</title>
      </Helmet>

      <Container>
        <Link
          to="/instructors"
          className="btn btn-ghost btn-sm gap-2 mb-6 rounded-full"
        >
          <FaArrowLeft /> All Instructors
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 bg-base-100 border border-base-300 rounded-2xl shadow-lg overflow-hidden mb-14">
          <div className="lg:col-span-4 bg-base-200 overflow-hidden">
            <img
              referrerPolicy="no-referrer"
              src={profile.image || DEFAULT_INSTRUCTOR_IMAGE}
              alt={profile.name}
              onError={handleImageError(DEFAULT_INSTRUCTOR_IMAGE)}
              className="w-full h-80 lg:h-full object-cover object-top"
            />
          </div>
          <div className="lg:col-span-8 flex flex-col p-8 lg:p-12 justify-center space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              RhythmVerse Faculty
            </p>
            <h1 className="font-display text-4xl lg:text-5xl font-bold">
              {profile.name}
            </h1>
            <p className="inline-flex items-center gap-2 text-sm opacity-75 break-all">
              <FaEnvelope /> {profile.email}
            </p>
            <div className="flex flex-wrap gap-2">
              {(profile.specialties || []).map((spec) => (
                <span key={spec} className="badge badge-secondary font-semibold">
                  {spec}
                </span>
              ))}
            </div>
            <p className="text-base lg:text-lg opacity-85 leading-relaxed">
              {profile.bio}
            </p>
            <StarRating
              rating={profile.avgRating}
              count={profile.reviewCount}
              showLabel
              size={18}
            />
            <div className="flex flex-wrap gap-8 pt-2">
              <div className="flex items-center gap-2 font-semibold">
                <FaUsers className="text-primary" /> {profile.totalStudents}{" "}
                Students
              </div>
              <div className="flex items-center gap-2 font-semibold">
                <FaBook className="text-primary" /> {profile.classCount}{" "}
                {profile.classCount === 1 ? "Course" : "Courses"}
              </div>
            </div>
          </div>
        </div>

        <h2 className="font-display text-3xl font-bold mb-6">
          Courses by {profile.name}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {(profile.classes || []).map((cls) => (
            <ClassesCard key={cls._id} singleClass={cls} />
          ))}
        </div>
      </Container>
    </div>
  );
};

export default InstructorProfile;
