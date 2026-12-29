import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Helmet } from "react-helmet-async";
import Container from "../../components/Container/Container";
import InstructorsCard from "../../components/InstructorsCard/InstructorsCard";
import { API_BASE_URL } from "../../config/api";

const Instructors = () => {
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
          <title>RhythmVerse | Instructors</title>
        </Helmet>
        <div className="py-16">
          <h2 className="text-4xl font-bold uppercase text-center mb-16">
            All Instructors
          </h2>

          {isPending && (
            <div className="flex justify-center py-20">
              <span className="loading loading-spinner loading-lg text-primary" />
            </div>
          )}

          {isError && (
            <div className="alert alert-error max-w-lg mx-auto">
              <span>
                Unable to load instructors right now. Please try again.
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {classes.map((instructor) => (
              <InstructorsCard key={instructor._id} instructor={instructor} />
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Instructors;
