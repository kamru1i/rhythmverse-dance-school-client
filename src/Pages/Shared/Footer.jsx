import { useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { FaInstagram, FaYoutube, FaFacebookF, FaPaperPlane } from "react-icons/fa";
import logo from "../../assets/site-logo.ico";

const Footer = () => {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    Swal.fire({
      position: "top-end",
      icon: "success",
      title: "Subscribed to studio updates!",
      showConfirmButton: false,
      timer: 1500,
    });
    setEmail("");
  };

  return (
    <footer className="bg-[#120d16] text-[#f5eef1] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img
              className="w-12 h-12 object-contain rounded-lg bg-white/10 p-1"
              src={logo}
              alt="RhythmVerse logo"
            />
            <div>
              <Link
                to="/"
                className="font-display font-extrabold text-2xl text-white"
              >
                RhythmVerse
              </Link>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#fdd8d6]">
                Dance School
              </p>
            </div>
          </div>
          <p className="text-sm text-white/70 leading-relaxed">
            A contemporary conservatory uniting classical ballet, street styles,
            Latin rhythms, and theatrical storytelling under master mentors.
          </p>
          <div className="flex items-center gap-3 pt-1">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="btn btn-circle btn-sm bg-white/10 border-0 text-white hover:bg-primary"
            >
              <FaInstagram />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="btn btn-circle btn-sm bg-white/10 border-0 text-white hover:bg-primary"
            >
              <FaYoutube />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="btn btn-circle btn-sm bg-white/10 border-0 text-white hover:bg-primary"
            >
              <FaFacebookF />
            </a>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#fdd8d6]">
            Explore Studio
          </h3>
          <ul className="space-y-2 text-sm text-white/75">
            <li>
              <Link to="/" className="hover:text-[#fdd8d6] transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/classes" className="hover:text-[#fdd8d6] transition">
                All Dance Classes
              </Link>
            </li>
            <li>
              <Link
                to="/instructors"
                className="hover:text-[#fdd8d6] transition"
              >
                Master Instructors
              </Link>
            </li>
            <li>
              <Link to="/schedule" className="hover:text-[#fdd8d6] transition">
                Weekly Schedule
              </Link>
            </li>
            <li>
              <Link to="/dashboard" className="hover:text-[#fdd8d6] transition">
                Dashboard
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#fdd8d6]">
            Contact
          </h3>
          <ul className="space-y-2 text-sm text-white/75">
            <li>
              <a
                href="tel:+8801839006867"
                className="hover:text-[#fdd8d6] transition"
              >
                +880 1839 00 6867
              </a>
            </li>
            <li>
              <a
                href="mailto:contact@rhythmversedance.com"
                className="hover:text-[#fdd8d6] transition"
              >
                contact@rhythmversedance.com
              </a>
            </li>
            <li>4312, Chittagong, Bangladesh</li>
            <li>
              <a
                href="https://rhythm-verse-dance-school-server.vercel.app/api-docs"
                target="_blank"
                rel="noreferrer"
                className="text-[#fdd8d6] hover:underline"
              >
                OpenAPI Docs &rarr;
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#fdd8d6]">
            Studio Dispatch
          </h3>
          <p className="text-sm text-white/70">
            Get recital invites, guest workshops, and new term schedules.
          </p>
          <form onSubmit={handleSubscribe} className="join w-full">
            <input
              id="footer-newsletter-email"
              name="newsletterEmail"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              aria-label="Email for newsletter"
              className="input input-sm join-item w-full bg-white/10 border-white/20 text-white placeholder:text-white/40"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="btn btn-sm btn-primary join-item"
            >
              <FaPaperPlane />
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 px-6 text-center text-xs text-white/55">
        Copyright &copy; {year} RhythmVerse Dance School — All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
