import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Helmet } from "react-helmet-async";
import { FaSearch } from "react-icons/fa";
import Container from "../../components/Container/Container";
import InstructorsCard from "../../components/InstructorsCard/InstructorsCard";
import { CardSkeletonGrid } from "../../components/Skeletons/Skeletons";
import { API_BASE_URL } from "../../config/api";

const Instructors = () => {
  const [search, setSearch] = useState("");

  const {
    data: instructors = [],
    isPending,
    isError,
  } = useQuery({
    queryKey: ["instructors", search],
    queryFn: async () => {
      const url = search.trim()
        ? `${API_BASE_URL}/instructors?search=${encodeURIComponent(
            search.trim()
          )}`
        : `${API_BASE_URL}/instructors`;
      const res = await axios.get(url);
      return res.data;
    },
  });

  return (
    <div className="pt-24 pb-20">
      <Helmet>
        <title>RhythmVerse | Instructors</title>
      </Helmet>

      <Container>
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            World-Class Faculty
          </p>
          <h1 className="font-display text-4xl lg:text-5xl font-bold mt-2">
            Meet Our Instructors
          </h1>
          <p className="text-base opacity-75 mt-3">
            Unique, verified profiles deduplicated across every active studio
            course.
          </p>
        </div>

        <div className="max-w-md mx-auto mb-10">
          <label className="input input-bordered rounded-full flex items-center gap-2 w-full">
            <FaSearch className="opacity-50" />
            <input
              id="instructors-search"
              name="search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search instructor or specialty..."
              className="grow"
            />
          </label>
        </div>

        {isPending && <CardSkeletonGrid count={6} />}

        {isError && (
          <div className="alert alert-error max-w-lg mx-auto">
            <span>Unable to load instructors right now. Please try again.</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {instructors.map((instructor) => (
            <InstructorsCard key={instructor.email} instructor={instructor} />
          ))}
        </div>
      </Container>
    </div>
  );
};

export default Instructors;
