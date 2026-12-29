import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Helmet } from "react-helmet-async";
import Container from "../../components/Container/Container";
import ClassesCard from "../../components/ClassesCard/ClassesCard";
import { API_BASE_URL } from "../../config/api";

const Classes = () => {
  const {
    data: classes = [],
    isPending,
    isError,
  } = useQuery({
    queryKey: ["classes"],
    queryFn: async () => {
      const res = await axios.get(`${API_BASE_URL}/classes`);
      return res.data;
    },
  });

  return (
    <div className="pt-24">
      <Container>
        <Helmet>
          <title>RhythmVerse | Classes</title>
        </Helmet>
        <div className="py-16">
          <h2 className="text-4xl font-bold uppercase text-center mb-16">
            All Classes
          </h2>

          {isPending && (
            <div className="flex justify-center py-20">
              <span className="loading loading-spinner loading-lg text-primary" />
            </div>
          )}

          {isError && (
            <div className="alert alert-error max-w-lg mx-auto">
              <span>Unable to load classes right now. Please try again.</span>
            </div>
          )}

          {!isPending && !isError && classes.length === 0 && (
            <p className="text-center text-lg opacity-70 py-12">
              No approved classes are available yet.
            </p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {classes.map((singleClass) => (
              <ClassesCard key={singleClass._id} singleClass={singleClass} />
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Classes;
