import { LottieLight } from "lottie-react";
import { Link } from "react-router-dom";
import image from "../../assets/404-error.json";

const Error = () => {
  return (
    <div className="relative min-h-screen bg-base-100">
      <div className="absolute left-1/2 -translate-x-1/2 bottom-12 z-10">
        <Link
          to="/"
          className="inline-block bg-[#FDD8D6] text-gray-900 hover:bg-[#DDDCDC] cursor-pointer transition-transform hover:-translate-y-0.5 px-6 py-3 text-xl font-medium rounded"
        >
          Go Back Home
        </Link>
      </div>
      <LottieLight className="w-full h-[100vh]" src={image} autoplay loop />
    </div>
  );
};

export default Error;
