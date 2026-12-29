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
        {
          name: data.name,
          email: data.email,
          image: data.image,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setLoading(false);
      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Registration Successful",
        showConfirmButton: false,
        timer: 1500,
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
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setLoading(false);
      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Registration Successful",
        showConfirmButton: false,
        timer: 1500,
      });
      navigate(from, { replace: true });
    } catch (err) {
      setError(err?.message || "Google sign-in failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center p-3 lg:p-6 min-h-screen bg-base-100 text-base-content">
      <Helmet>
        <title>RhythmVerse | Register</title>
      </Helmet>
      <div className="card border border-[#FDD8D6] bg-base-100 p-8 lg:p-12 w-full max-w-md shadow-lg">
        <h2 className="text-center font-extrabold text-3xl mb-10">
          Please Register
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <label className="text-lg font-semibold flex flex-col gap-y-2">
            Name*
            <input
              className="input input-bordered border-2 border-[#FDD8D6] rounded-full w-full"
              type="text"
              {...register("name", { required: true })}
              placeholder="name"
            />
            {errors.name && (
              <p className="text-error text-sm">Name is required*</p>
            )}
          </label>
          <label className="text-lg font-semibold flex flex-col gap-y-2">
            PhotoURL*
            <input
              className="input input-bordered border-2 border-[#FDD8D6] rounded-full w-full"
              type="url"
              {...register("image", { required: true })}
              placeholder="photoURL"
            />
            {errors.image && (
              <p className="text-error text-sm">Enter your image URL*</p>
            )}
          </label>

          <label className="text-lg font-semibold flex flex-col gap-y-2">
            Email*
            <input
              className="input input-bordered border-2 border-[#FDD8D6] rounded-full w-full"
              type="email"
              {...register("email", { required: true })}
              placeholder="email"
            />
            {errors.email && (
              <p className="text-error text-sm">Enter valid email*</p>
            )}
          </label>

          <label className="relative text-lg font-semibold flex flex-col gap-y-2">
            Password*
            <input
              className="input input-bordered border-2 border-[#FDD8D6] rounded-full w-full pr-12"
              type={isShow ? "text" : "password"}
              {...register("password", {
                required: true,
                minLength: 6,
                maxLength: 20,
                pattern: /(?=.*[A-Z])(?=.*[!@#$&*])(?=.*[0-9])(?=.*[a-z])/,
              })}
              placeholder="password"
            />
            <button
              type="button"
              aria-label={isShow ? "Hide password" : "Show password"}
              onClick={() => setIsShow((prev) => !prev)}
              className="absolute top-[3.1rem] right-4 cursor-pointer opacity-80"
            >
              {isShow ? <FaEyeSlash /> : <FaEye />}
            </button>
            {errors.password?.type === "required" && (
              <p className="text-error text-sm">Password is required*</p>
            )}
            {errors.password?.type === "minLength" && (
              <p className="text-error text-sm">
                Password must be at least 6 characters*
              </p>
            )}
            {errors.password?.type === "maxLength" && (
              <p className="text-error text-sm">
                Password must be less than 20 characters*
              </p>
            )}
            {errors.password?.type === "pattern" && (
              <p className="text-error text-sm">
                Password must have uppercase, lowercase, number &amp; special
                character (!@#$&amp;*)*
              </p>
            )}
          </label>

          <label className="relative text-lg font-semibold flex flex-col gap-y-2">
            Confirm Password*
            <input
              className="input input-bordered border-2 border-[#FDD8D6] rounded-full w-full pr-12"
              type={isShowAnother ? "text" : "password"}
              {...register("confirm", { required: true })}
              placeholder="confirm password"
            />
            <button
              type="button"
              aria-label={isShowAnother ? "Hide password" : "Show password"}
              onClick={() => setIsShowAnother((prev) => !prev)}
              className="absolute top-[3.1rem] right-4 cursor-pointer opacity-80"
            >
              {isShowAnother ? <FaEyeSlash /> : <FaEye />}
            </button>
            {errors.confirm && (
              <p className="text-error text-sm">
                Confirm password is required*
              </p>
            )}
          </label>

          {error && <p className="text-error text-sm">{error}</p>}

          <button
            disabled={loading}
            className="w-full bg-[#FDD8D6] text-gray-900 hover:bg-[#DDDCDC] py-3 text-lg font-semibold rounded-full cursor-pointer transition"
            type="submit"
          >
            {loading ? (
              <TbFidgetSpinner className="m-auto animate-spin" size={24} />
            ) : (
              "Register"
            )}
          </button>
        </form>
        <p className="my-6 text-center">
          Already registered? Please{" "}
          <Link className="underline font-semibold" to="/login">
            Login
          </Link>
        </p>

        <button
          type="button"
          disabled={loading}
          onClick={handleGoogleLogin}
          className="inline-flex items-center justify-center gap-2 w-full bg-[#FDD8D6] text-gray-900 hover:bg-[#DDDCDC] cursor-pointer rounded-full py-3 text-lg font-semibold transition"
        >
          <FcGoogle size={24} />
          Continue with Google
        </button>
      </div>
    </div>
  );
};

export default Register;
