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

const Login = () => {
  const { loading, setLoading, googleLogin, loginUser } =
    useContext(AuthContext);
  const [isShow, setIsShow] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const { register, handleSubmit } = useForm();

  const onSubmit = async (data) => {
    setError("");
    try {
      await loginUser(data.email, data.password);
      setLoading(false);
      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Login Successful",
        showConfirmButton: false,
        timer: 1500,
      });
      navigate(from, { replace: true });
    } catch (err) {
      setError(err?.message || "Failed to login. Please check your credentials.");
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
        title: "Login Successful",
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
        <title>RhythmVerse | Login</title>
      </Helmet>
      <div className="card border border-[#FDD8D6] bg-base-100 p-8 lg:p-12 w-full max-w-md shadow-lg">
        <h2 className="text-center font-extrabold text-3xl mb-10">
          Please Login
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <label className="text-lg font-semibold flex flex-col gap-y-2">
            Email
            <input
              className="input input-bordered border-2 border-[#FDD8D6] rounded-full w-full"
              type="email"
              {...register("email", { required: true })}
              placeholder="email"
            />
          </label>

          <label className="text-lg font-semibold flex flex-col gap-y-2 relative">
            Password
            <input
              className="input input-bordered border-2 border-[#FDD8D6] rounded-full w-full pr-12"
              type={isShow ? "text" : "password"}
              {...register("password", { required: true })}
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
              "Login"
            )}
          </button>
        </form>
        <p className="my-6 text-center">
          New to here? Please{" "}
          <Link className="underline font-semibold" to="/register">
            Register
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

export default Login;
