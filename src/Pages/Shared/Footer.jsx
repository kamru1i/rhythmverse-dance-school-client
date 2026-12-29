import { Link } from "react-router-dom";
import logo from "../../assets/site-logo.ico";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer sm:footer-horizontal flex flex-col lg:flex-row justify-between gap-8 p-10 lg:p-12 bg-black text-neutral-content">
      <div>
        <img
          className="w-20 h-20 -ml-2 object-contain"
          src={logo}
          alt="RhythmVerse logo"
        />
        <Link
          to="/"
          className="cursor-pointer font-extrabold text-xl lg:text-2xl flex flex-col"
        >
          RhythmVerse
          <span className="text-sm lg:text-base text-[#DDDCDC] font-semibold tracking-[0.29em] lg:tracking-[0.23em]">
            Dance School
          </span>
        </Link>
        <small className="text-[#DDDCDC] mt-2">
          Copyright &copy; {year} RhythmVerse Dance School - All rights reserved
        </small>
      </div>
      <div>
        <span className="footer-title">Services</span>
        <Link to="/login" className="link link-hover">
          Login
        </Link>
        <Link to="/register" className="link link-hover">
          Register
        </Link>
        <Link to="/classes" className="link link-hover">
          Classes
        </Link>
        <Link to="/instructors" className="link link-hover">
          Instructors
        </Link>
      </div>
      <div>
        <span className="footer-title">Explore</span>
        <Link to="/" className="link link-hover">
          Home
        </Link>
        <Link to="/classes" className="link link-hover">
          All Classes
        </Link>
        <Link to="/instructors" className="link link-hover">
          All Instructors
        </Link>
        <Link to="/dashboard" className="link link-hover">
          Dashboard
        </Link>
      </div>
      <div>
        <span className="footer-title">Legal</span>
        <Link to="/" className="link link-hover">
          Terms of use
        </Link>
        <Link to="/" className="link link-hover">
          Privacy policy
        </Link>
        <Link to="/" className="link link-hover">
          Cookie policy
        </Link>
      </div>
      <div>
        <span className="footer-title">Contact Us</span>
        <a href="tel:+8801839006867" className="link link-hover">
          Phone: +880 1839 00 6867
        </a>
        <a
          href="mailto:contact@rhythmversedance.com"
          className="link link-hover"
        >
          Email: contact@rhythmversedance.com
        </a>
        <span>Address: 4312, Chittagong, Bangladesh</span>
      </div>
    </footer>
  );
};

export default Footer;
