import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Helmet } from "react-helmet-async";
import { FaClock, FaMapMarkerAlt, FaCheckCircle } from "react-icons/fa";
import Container from "../../components/Container/Container";
import { CardSkeletonGrid } from "../../components/Skeletons/Skeletons";
import { AuthContext } from "../../provider/AuthProvider";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { API_BASE_URL } from "../../config/api";

const DAYS = [
  "All",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const Schedule = () => {
  const { user } = useContext(AuthContext);
  const [axiosSecure] = useAxiosSecure();
  const [selectedDay, setSelectedDay] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");

  const { data: slots = [], isPending } = useQuery({
    queryKey: ["schedule", selectedDay, selectedLevel],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (selectedDay !== "All") params.set("day", selectedDay);
      if (selectedLevel !== "All") params.set("level", selectedLevel);
      const url = params.toString()
        ? `${API_BASE_URL}/schedule?${params.toString()}`
        : `${API_BASE_URL}/schedule`;
      const res = await axios.get(url);
      return res.data;
    },
  });

  const { data: enrolledPayments = [] } = useQuery({
    queryKey: ["enrolled", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/payment?email=${encodeURIComponent(user.email)}`
      );
      return res.data;
    },
  });

  const enrolledIds = new Set(
    enrolledPayments.map((p) => String(p.classId || ""))
  );

  return (
    <div className="pt-24 pb-20">
      <Helmet>
        <title>RhythmVerse | Weekly Studio Schedule</title>
      </Helmet>

      <Container>
        <div className="text-center max-w-3xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Live Studio Timetable
          </p>
          <h1 className="font-display text-4xl lg:text-5xl font-bold mt-2">
            Weekly Class Schedule
          </h1>
          <p className="text-base opacity-75 mt-3">
            Plan your week across Studio A–D. Enrolled sessions are highlighted
            automatically when signed in.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap justify-center gap-2">
            {DAYS.map((day) => (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDay(day)}
                className={`btn btn-sm rounded-full ${
                  selectedDay === day
                    ? "btn-primary"
                    : "btn-ghost border border-base-300"
                }`}
              >
                {day === "All" ? "All Days" : day.slice(0, 3)}
              </button>
            ))}
          </div>

          <select
            id="schedule-level"
            name="level"
            aria-label="Filter schedule by level"
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="select select-bordered select-sm rounded-full w-48"
          >
            <option value="All">All Skill Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
            <option value="All Levels">All Levels</option>
          </select>
        </div>

        {isPending ? (
          <CardSkeletonGrid count={6} />
        ) : slots.length === 0 ? (
          <div className="text-center py-16 bg-base-200/40 rounded-2xl border border-base-300">
            <p className="font-display text-2xl font-bold">
              No sessions match this filter
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {slots.map((slot, idx) => {
              const isEnrolled = enrolledIds.has(String(slot.classId));
              return (
                <article
                  key={`${slot.classId}-${slot.day}-${idx}`}
                  className={`card border shadow-sm p-5 space-y-3 ${
                    isEnrolled
                      ? "bg-primary/5 border-primary/50"
                      : "bg-base-100 border-base-300"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="badge badge-primary font-bold">
                      {slot.day}
                    </span>
                    {isEnrolled ? (
                      <span className="badge badge-success text-white gap-1 font-semibold">
                        <FaCheckCircle /> Enrolled
                      </span>
                    ) : (
                      <span className="badge badge-outline badge-sm">
                        {slot.level}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl font-bold leading-snug">
                    {slot.title}
                  </h3>

                  <div className="space-y-1.5 text-sm opacity-80">
                    <p className="flex items-center gap-2 font-mono font-semibold">
                      <FaClock className="text-primary" /> {slot.startTime} –{" "}
                      {slot.endTime}
                    </p>
                    <p className="flex items-center gap-2">
                      <FaMapMarkerAlt className="text-primary" />{" "}
                      {slot.studioRoom}
                    </p>
                    <p>
                      Instructor:{" "}
                      <strong>{slot.instructor?.name || "TBA"}</strong>
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-base-300">
                    <span className="text-xs font-semibold opacity-75">
                      {slot.availableSeats} seats left &middot; ${slot.price}
                    </span>
                    <Link
                      to={`/classes/${slot.classId}`}
                      className="btn btn-primary btn-xs rounded-full px-4"
                    >
                      View Class
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </Container>
    </div>
  );
};

export default Schedule;
