import { Link } from "react-router-dom";
import Container from "../../components/Container/Container";

const NEWS_ITEMS = [
  {
    image: "https://i.ibb.co/wdr7dq5/arthur-murray.webp",
    alt: "Arthur Murray ballroom dance instructor",
    title: "Why you should learn Musical Theater Dance?",
    summary:
      "Musical theater dance combines elements of various dance styles, incorporating storytelling, character expression, and performance techniques...",
  },
  {
    image: "https://i.ibb.co/mt52VCs/Albert-Torres.jpg",
    alt: "Albert Torres Latin dance choreographer",
    title: "Contemporary Fusion Dance is a Classic Thing!",
    summary:
      "Contemporary fusion combines elements of different dance styles, often blending modern, ballet, jazz, and rhythmic improvisation...",
  },
  {
    image: "https://i.ibb.co/rM3pFYy/akram-khan.jpg",
    alt: "Akram Khan contemporary fusion dancer",
    title: "Ballet Dance: Foundation of Modern Styles",
    summary:
      "Ballet is a classical dance form characterized by precise and graceful movements, posture control, and strong musicality...",
  },
];

const RecentNews = () => {
  return (
    <Container>
      <h2 className="text-4xl font-bold uppercase text-center my-16">
        Recent News
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-24">
        {NEWS_ITEMS.map((item) => (
          <article key={item.title} className="card w-full bg-base-100 shadow-xl">
            <figure>
              <img
                className="h-80 w-full object-cover"
                src={item.image}
                alt={item.alt}
              />
            </figure>
            <div className="card-body">
              <h3 className="card-title">{item.title}</h3>
              <p>{item.summary}</p>
              <div className="card-actions justify-end mt-2">
                <Link
                  to="/classes"
                  className="badge badge-outline p-3 hover:bg-[#FDD8D6] hover:text-gray-900 hover:border-[#FDD8D6] transition"
                >
                  Explore Classes
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Container>
  );
};

export default RecentNews;
