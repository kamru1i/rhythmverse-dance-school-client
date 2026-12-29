import { useState } from "react";
import { Link } from "react-router-dom";
import { FaTimes, FaClock, FaArrowRight } from "react-icons/fa";
import Container from "../../components/Container/Container";

const NEWS_ITEMS = [
  {
    image: "https://i.ibb.co/wdr7dq5/arthur-murray.webp",
    alt: "Arthur Murray ballroom dance instructor",
    tag: "Technique",
    readTime: "4 min read",
    title: "Why You Should Learn Musical Theater Dance",
    summary:
      "Musical theater dance unites jazz precision, storytelling, and stage presence into an unforgettable performance craft.",
    body: [
      "Musical theater dance bridges choreography and dramatic acting. Unlike purely abstract styles, every turn, pause, and gesture carries character motivation that audiences feel from the back row.",
      "In RhythmVerse's Studio D — Stage Lab, students practice audition-style combinations, lyric interpretation, and ensemble synchronization while building cardiovascular stamina and vocal breath control.",
      "Whether you dream of Broadway stages or simply want to unlock fearless self-expression, musical theater builds confidence that translates far beyond the dance floor.",
    ],
  },
  {
    image: "https://i.ibb.co/mt52VCs/Albert-Torres.jpg",
    alt: "Albert Torres Latin dance choreographer",
    tag: "Style Spotlight",
    readTime: "3 min read",
    title: "Contemporary Fusion: Breaking Every Boundary",
    summary:
      "Contemporary fusion blends ballet lines, jazz accents, and urban musicality into a bold, personal movement vocabulary.",
    body: [
      "Modern dancers rarely stay inside one rigid box. Contemporary fusion invites you to pair grounded floorwork with sharp syncopation and classical control.",
      "Our faculty designs progressive 10-week fusion arcs that begin with breath and isolation drills before culminating in filmed studio showcase pieces.",
      "Try pairing a weekly Fusion session with Ballet or Hip-Hop from our live timetable to accelerate versatility and spatial awareness.",
    ],
  },
  {
    image: "https://i.ibb.co/rM3pFYy/akram-khan.jpg",
    alt: "Akram Khan contemporary fusion dancer",
    tag: "Foundations",
    readTime: "5 min read",
    title: "Ballet as the Timeless Foundation of All Dance",
    summary:
      "Discover how classical posture, turnout, and musical phrasing elevate hip-hop, jazz, Latin, and contemporary artistry.",
    body: [
      "Even street and Latin champions credit classical ballet mechanics for cleaner spins, safer landings, and effortless balance.",
      "You do not need prior training to start at RhythmVerse. Our Beginner Ballet track emphasizes joint-friendly alignment, clear port de bras, and encouraging small-group feedback.",
      "Within a single 12-week term, dancers notice stronger core stability, heightened musical sensitivity, and poised confidence across every other class they take.",
    ],
  },
];

const RecentNews = () => {
  const [activeArticle, setActiveArticle] = useState(null);

  return (
    <section className="py-16 bg-base-200/35 border-t border-base-300/70">
      <Container>
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Academy Journal
          </p>
          <h2 className="font-display text-3xl lg:text-5xl font-bold mt-2">
            Recent News &amp; Insights
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-8">
          {NEWS_ITEMS.map((item) => (
            <article
              key={item.title}
              className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <figure>
                <img
                  className="h-64 w-full object-cover object-top"
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                />
              </figure>
              <div className="card-body">
                <div className="flex items-center justify-between text-xs font-semibold opacity-70 mb-1">
                  <span className="badge badge-secondary badge-sm">
                    {item.tag}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <FaClock /> {item.readTime}
                  </span>
                </div>
                <h3 className="card-title font-display text-2xl font-bold">
                  {item.title}
                </h3>
                <p className="text-sm opacity-80 leading-relaxed">
                  {item.summary}
                </p>
                <div className="card-actions justify-end mt-4">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(item)}
                    className="btn btn-sm btn-outline btn-primary rounded-full gap-1.5"
                  >
                    Read Article <FaArrowRight />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {activeArticle && (
          <div className="modal modal-open z-50" role="dialog" aria-modal="true">
            <div className="modal-box max-w-2xl p-0 overflow-hidden">
              <div className="relative">
                <img
                  src={activeArticle.image}
                  alt={activeArticle.alt}
                  className="w-full h-64 object-cover object-top"
                />
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  aria-label="Close article"
                  className="btn btn-circle btn-sm absolute top-3 right-3 bg-black/60 text-white border-0"
                >
                  <FaTimes />
                </button>
              </div>
              <div className="p-6 lg:p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="badge badge-secondary font-semibold">
                    {activeArticle.tag}
                  </span>
                  <span className="text-xs opacity-65">
                    {activeArticle.readTime}
                  </span>
                </div>
                <h3 className="font-display text-3xl font-bold">
                  {activeArticle.title}
                </h3>
                <div className="space-y-3 text-base leading-relaxed opacity-85">
                  {activeArticle.body.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
                <div className="modal-action">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(null)}
                    className="btn btn-ghost rounded-full"
                  >
                    Close
                  </button>
                  <Link
                    to="/classes"
                    onClick={() => setActiveArticle(null)}
                    className="btn btn-primary rounded-full gap-2"
                  >
                    Explore Related Classes <FaArrowRight />
                  </Link>
                </div>
              </div>
            </div>
            <div
              className="modal-backdrop"
              onClick={() => setActiveArticle(null)}
            />
          </div>
        )}
      </Container>
    </section>
  );
};

export default RecentNews;
