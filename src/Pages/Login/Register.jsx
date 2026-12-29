import { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { FcGoogle } from "react-icons/fc";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { TbFidgetSpinner } from "react-icons/tb";
import Swal from "sweetalert2";
import axios from "axios";
import { Helmet } from "react-helmet-async";
import { AuthContext } from "../../provider/AuthProvider";
import { API_BASE_URL } from "../../config/api";

const Register = () => {
  const { loading, setLoading, createUser, updateUserProfile, googleLogin } =
    useContext(AuthContext);
  const [isShow, setIsShow] = useState(false);
  const [isShowAnother, setIsShowAnother] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setError("");
    if (data.password !== data.confirm) {
      setError("Password mismatched, please try again");
      return;
    }

    try {
      const result = await createUser(data.email, data.password);
      await updateUserProfile(data.name, data.image);
      const token = await result.user.getIdToken();
      await axios.put(
        `${API_BASE_URL}/users`,
        { name: data.name, email: data.email, image: data.image },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setLoading(false);
      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Registration Successful",
        showConfirmButton: false,
        timer: 1400,
      });
      navigate(from, { replace: true });
    } catch (err) {
      setError(err?.message || "Registration failed. Please try again.");
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    try {
      const result = await googleLogin();
      const loggedUser = result.user;
      const token = await loggedUser.getIdToken();
      await axios.put(
        `${API_BASE_URL}/users`,
        {
          name: loggedUser?.displayName || "Student",
          email: loggedUser?.email,
          image: loggedUser?.photoURL || "",
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setLoading(false);
      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Registration Successful",
        showConfirmButton: false,
        timer: 1400,
      });
      navigate(from, { replace: true });
    } catch (err) {
      setError(err?.message || "Google sign-in failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 lg:p-8 bg-base-200/60 text-base-content">
      <Helmet>
        <title>RhythmVerse | Register</title>
      </Helmet>

      <div className="card bg-base-100 border border-base-300 shadow-2xl p-8 lg:p-10 w-full max-w-lg">
        <div className="text-center mb-6">
          <Link to="/" className="font-display text-3xl font-extrabold text-primary">
            RhythmVerse
          </Link>
          <h1 className="font-display text-3xl font-bold mt-2">
            Join the Studio
          </h1>
          <p className="text-sm opacity-70 mt-1">
            Create your dancer profile to save classes and enroll.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <label className="text-sm font-semibold flex flex-col gap-1">
            Full Name*
            <input
              className="input input-bordered rounded-xl w-full"
              type="text"
              {...register("name", { required: true })}
              placeholder="Your name"
            />
            {errors.name && (
              <span className="text-error text-xs">Name is required</span>
            )}
          </label>

          <label className="text-sm font-semibold flex flex-col gap-1">
            Photo URL*
            <input
              className="input input-bordered rounded-xl w-full"
              type="url"
              {...register("image", { required: true })}
              placeholder="https://..."
            />
            {errors.image && (
              <span className="text-error text-xs">Enter a valid image URL</span>
            )}
          </label>

          <label className="text-sm font-semibold flex flex-col gap-1">
            Email*
            <input
              className="input input-bordered rounded-xl w-full"
              type="email"
              {...register("email", { required: true })}
              placeholder="you@example.com"
            />
            {errors.email && (
              <span className="text-error text-xs">Enter a valid email</span>
            )}
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="relative text-sm font-semibold flex flex-col gap-1">
              Password*
              <input
                className="input input-bordered rounded-xl w-full pr-10"
                type={isShow ? "text" : "password"}
                {...register("password", {
                  required: true,
                  minLength: 6,
                  maxLength: 20,
                  pattern: /(?=.*[A-Z])(?=.*[!@#$&*])(?=.*[0-9])(?=.*[a-z])/,
                })}
                placeholder="••••••••"
              />
              <button
                type="button"
                aria-label={isShow ? "Hide password" : "Show password"}
                onClick={() => setIsShow((prev) => !prev)}
                className="absolute top-[2.15rem] right-3 opacity-70 cursor-pointer"
              >
                {isShow ? <FaEyeSlash /> : <FaEye />}
              </button>
            </label>

            <label className="relative text-sm font-semibold flex flex-col gap-1">
              Confirm*
              <input
                className="input input-bordered rounded-xl w-full pr-10"
                type={isShowAnother ? "text" : "password"}
                {...register("confirm", { required: true })}
                placeholder="••••••••"
              />
              <button
                type="button"
                aria-label={isShowAnother ? "Hide password" : "Show password"}
                onClick={() => setIsShowAnother((prev) => !prev)}
                className="absolute top-[2.15rem] right-3 opacity-70 cursor-pointer"
              >
                {isShowAnother ? <FaEyeSlash /> : <FaEye />}
              </button>
            </label>
          </div>
          {errors.password && (
            <p className="text-error text-xs">
              Password must be 6–20 chars with upper, lower, number &amp; special
              character (!@#$&amp;*).
            </p>
          )}
          {error && <p className="text-error text-sm font-medium">{error}</p>}

          <button
            disabled={loading}
            className="btn btn-primary w-full rounded-full text-base font-semibold mt-2"
            type="submit"
          >
            {loading ? (
              <TbFidgetSpinner className="animate-spin" size={22} />
            ) : (
              "Create Account"
            )}
          </button>
        </form>

        <div className="divider text-xs opacity-60">OR</div>

        <button
          type="button"
          disabled={loading}
          onClick={handleGoogleLogin}
          className="btn btn-outline w-full rounded-full gap-2 font-semibold"
        >
          <FcGoogle size={22} /> Continue with Google
        </button>

        <p className="mt-6 text-center text-sm opacity-80">
          Already registered?{" "}
          <Link className="text-primary font-bold hover:underline" to="/login">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
