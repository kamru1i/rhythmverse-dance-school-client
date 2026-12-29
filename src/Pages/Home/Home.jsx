import Banner from "./Banner";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Helmet } from "react-helmet-async";
import PopularClasses from "./PopularClasses";
import PopularInstructors from "./PopularInstructors";
import TopInstructor from "./TopInstructor";
import RecentNews from "./RecentNews";
import { API_BASE_URL } from "../../config/api";

const Home = () => {
  const { data: classes = [], isPending } = useQuery({
    queryKey: ["popularClasses", 6],
    queryFn: async () => {
      const res = await axios.get(`${API_BASE_URL}/classes?limit=6`);
      return res.data;
    },
  });

  return (
    <div className="pt-24">
      <Helmet>
        <title>RhythmVerse | Home</title>
      </Helmet>

      <Banner />
      {isPending ? (
        <div className="flex justify-center py-20">
          <span className="loading loading-spinner loading-lg text-primary" />
        </div>
      ) : (
        <>
          <PopularClasses classes={classes} />
          <PopularInstructors classes={classes} />
          <TopInstructor classes={classes} />
        </>
      )}
      <RecentNews />
    </div>
  );
};

export default Home;
