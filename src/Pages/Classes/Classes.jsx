import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Helmet } from "react-helmet-async";
import { FaSearch, FaSlidersH, FaTimes } from "react-icons/fa";
import Container from "../../components/Container/Container";
import ClassesCard from "../../components/ClassesCard/ClassesCard";
import { CardSkeletonGrid } from "../../components/Skeletons/Skeletons";
import { API_BASE_URL } from "../../config/api";

const CATEGORIES = [
  "All",
  "Ballet",
  "Hip-Hop",
  "Contemporary",
  "Contemporary Fusion",
  "Jazz",
  "Latin",
  "Ballroom",
  "Tap",
  "Street / Urban",
  "Folk & Cultural",
  "Musical Theater",
];

const LEVELS = ["All", "Beginner", "Intermediate", "Advanced", "All Levels"];

const Classes = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(
    searchParams.get("category") || "All"
  );
  const [level, setLevel] = useState("All");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("popular");

  const queryParams = useMemo(() => {
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (category && category !== "All") params.set("category", category);
    if (level && level !== "All") params.set("level", level);
    if (maxPrice) params.set("maxPrice", maxPrice);
    if (sort) params.set("sort", sort);
    return params.toString();
  }, [search, category, level, maxPrice, sort]);

  const {
    data: classes = [],
    isPending,
    isError,
  } = useQuery({
    queryKey: ["classes", queryParams],
    queryFn: async () => {
      const url = queryParams
        ? `${API_BASE_URL}/classes?${queryParams}`
        : `${API_BASE_URL}/classes`;
      const res = await axios.get(url);
      return res.data;
    },
  });

  const handleCategoryChange = (nextCat) => {
    setCategory(nextCat);
    const next = new URLSearchParams(searchParams);
    if (nextCat === "All") next.delete("category");
    else next.set("category", nextCat);
    setSearchParams(next, { replace: true });
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setLevel("All");
    setMaxPrice("");
    setSort("popular");
    setSearchParams({}, { replace: true });
  };

  const hasFilters =
    Boolean(search.trim()) ||
    category !== "All" ||
    level !== "All" ||
    Boolean(maxPrice) ||
    sort !== "popular";

  return (
    <div className="pt-24 pb-20">
      <Helmet>
        <title>RhythmVerse | All Dance Classes</title>
      </Helmet>

      <Container>
        <div className="text-center max-w-3xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Curated Curriculum
          </p>
          <h1 className="font-display text-4xl lg:text-5xl font-bold mt-2">
            Explore Our Dance Classes
          </h1>
          <p className="text-base opacity-75 mt-3">
            Filter by style, skill level, and tuition to find your perfect
            weekly studio track.
          </p>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="card bg-base-100 border border-base-300 shadow-sm p-4 lg:p-6 mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
            <label className="input input-bordered flex items-center gap-2 lg:col-span-2 w-full">
              <FaSearch className="opacity-50" />
              <input
                id="classes-search"
                name="search"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search class, style, or instructor..."
                className="grow"
              />
            </label>

            <select
              id="classes-level"
              name="level"
              aria-label="Filter by skill level"
              className="select select-bordered w-full"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
            >
              {LEVELS.map((lv) => (
                <option key={lv} value={lv}>
                  {lv === "All" ? "All Levels" : lv}
                </option>
              ))}
            </select>

            <input
              id="classes-max-price"
              name="maxPrice"
              type="number"
              min="0"
              aria-label="Maximum price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="Max Price ($)"
              className="input input-bordered w-full"
            />

            <select
              id="classes-sort"
              name="sort"
              aria-label="Sort classes"
              className="select select-bordered w-full"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="popular">Most Popular</option>
              <option value="rating_desc">Highest Rated</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="seats_desc">Most Seats Left</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider opacity-60 inline-flex items-center gap-1 mr-1">
              <FaSlidersH /> Styles:
            </span>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`btn btn-xs rounded-full ${
                  category === cat
                    ? "btn-primary"
                    : "btn-ghost border border-base-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between text-sm pt-2 border-t border-base-300/70">
            <span className="opacity-75">
              Showing <strong>{classes.length}</strong>{" "}
              {classes.length === 1 ? "class" : "classes"}
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="btn btn-ghost btn-xs text-primary gap-1"
              >
                <FaTimes /> Clear Filters
              </button>
            )}
          </div>
        </div>

        {isPending && <CardSkeletonGrid count={6} />}

        {isError && (
          <div className="alert alert-error max-w-lg mx-auto">
            <span>Unable to load classes right now. Please try again.</span>
          </div>
        )}

        {!isPending && !isError && classes.length === 0 && (
          <div className="text-center py-16 space-y-3 bg-base-200/40 rounded-2xl border border-base-300">
            <p className="font-display text-2xl font-bold">
              No matching classes found
            </p>
            <p className="text-sm opacity-70">
              Try adjusting your search keywords, style, or price filter.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="btn btn-primary btn-sm rounded-full mt-2"
            >
              Reset Filters
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {classes.map((singleClass) => (
            <ClassesCard key={singleClass._id} singleClass={singleClass} />
          ))}
        </div>
      </Container>
    </div>
  );
};

export default Classes;
