import { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { FcGoogle } from "react-icons/fc";
import {
  FaEye,
  FaEyeSlash,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaUserShield,
} from "react-icons/fa";
import { TbFidgetSpinner } from "react-icons/tb";
import Swal from "sweetalert2";
import axios from "axios";
import { Helmet } from "react-helmet-async";
import { AuthContext, DEMO_ACCOUNTS } from "../../provider/AuthProvider";
import { API_BASE_URL } from "../../config/api";

const ROLE_ICONS = {
  student: FaUserGraduate,
  instructor: FaChalkboardTeacher,
  admin: FaUserShield,
};

const Login = () => {
  const { loading, setLoading, googleLogin, loginUser, demoLogin } =
    useContext(AuthContext);
  const [isShow, setIsShow] = useState(false);
  const [error, setError] = useState("");
  const [demoRole, setDemoRole] = useState("");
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
        timer: 1400,
      });
      navigate(from, { replace: true });
    } catch (err) {
      setError(
        err?.message || "Failed to login. Please check your credentials."
      );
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
        title: "Login Successful",
        showConfirmButton: false,
        timer: 1400,
      });
      navigate(from, { replace: true });
    } catch (err) {
      setError(err?.message || "Google sign-in failed. Please try again.");
      setLoading(false);
    }
  };

  const handleDemoClick = async (roleKey) => {
    setError("");
    setDemoRole(roleKey);
    try {
      const { redirect } = await demoLogin(roleKey);
      Swal.fire({
        position: "top-end",
        icon: "success",
        title: `Signed in as ${DEMO_ACCOUNTS[roleKey].label}`,
        showConfirmButton: false,
        timer: 1400,
      });
      navigate(redirect, { replace: true });
    } catch (err) {
      setError(err?.message || "Demo login failed. Please try again.");
    } finally {
      setDemoRole("");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 lg:p-8 bg-base-200/60 text-base-content">
      <Helmet>
        <title>RhythmVerse | Login</title>
      </Helmet>

      <div className="w-full max-w-5xl card lg:card-side bg-base-100 border border-base-300 shadow-2xl overflow-hidden">
        {/* Recruiter Demo Panel */}
        <div className="lg:w-[46%] bg-gradient-to-br from-[#181420] via-[#3a1230] to-[#be185d] text-white p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <Link
              to="/"
              className="font-display text-3xl font-extrabold tracking-tight"
            >
              RhythmVerse
            </Link>
            <p className="text-xs uppercase tracking-[0.25em] text-[#fdd8d6] font-bold">
              Portfolio Quick Access
            </p>
            <h2 className="font-display text-2xl lg:text-3xl font-bold pt-2">
              Try Every Dashboard in One Click
            </h2>
            <p className="text-sm text-white/80 leading-relaxed">
              No signup needed. Launch any role instantly to explore Student
              checkout &amp; certificates, Instructor analytics, or Admin
              approvals.
            </p>
          </div>

          <div className="space-y-3">
            {Object.values(DEMO_ACCOUNTS).map((account) => {
              const Icon = ROLE_ICONS[account.role];
              const isBusy = demoRole === account.role;
              return (
                <button
                  key={account.role}
                  type="button"
                  disabled={loading || Boolean(demoRole)}
                  onClick={() => handleDemoClick(account.role)}
                  className="w-full text-left p-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 transition flex items-center gap-3 cursor-pointer disabled:opacity-50"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#fdd8d6] text-[#1e1720] flex items-center justify-center shrink-0">
                    {isBusy ? (
                      <TbFidgetSpinner className="animate-spin" size={18} />
                    ) : (
                      <Icon size={18} />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-sm">{account.label}</p>
                    <p className="text-xs text-white/75 truncate">
                      {account.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <Link
            to="/"
            className="text-xs text-[#fdd8d6] hover:underline font-semibold"
          >
            &larr; Back to Studio Home
          </Link>
        </div>

        {/* Standard Login Form */}
        <div className="lg:w-[54%] p-8 lg:p-12 flex flex-col justify-center">
          <h1 className="font-display text-3xl lg:text-4xl font-bold mb-2">
            Welcome Back
          </h1>
          <p className="text-sm opacity-70 mb-8">
            Sign in with your studio account or Google.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <label className="text-sm font-semibold flex flex-col gap-1.5">
              Email Address
              <input
                className="input input-bordered rounded-xl w-full"
                type="email"
                {...register("email", { required: true })}
                placeholder="you@example.com"
              />
            </label>

            <label className="text-sm font-semibold flex flex-col gap-1.5 relative">
              Password
              <input
                className="input input-bordered rounded-xl w-full pr-12"
                type={isShow ? "text" : "password"}
                {...register("password", { required: true })}
                placeholder="••••••••"
              />
              <button
                type="button"
                aria-label={isShow ? "Hide password" : "Show password"}
                onClick={() => setIsShow((prev) => !prev)}
                className="absolute top-[2.35rem] right-4 cursor-pointer opacity-70"
              >
                {isShow ? <FaEyeSlash /> : <FaEye />}
              </button>
            </label>

            {error && <p className="text-error text-sm font-medium">{error}</p>}

            <button
              disabled={loading || Boolean(demoRole)}
              className="btn btn-primary w-full rounded-full text-base font-semibold"
              type="submit"
            >
              {loading && !demoRole ? (
                <TbFidgetSpinner className="animate-spin" size={22} />
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          <div className="divider text-xs opacity-60">OR</div>

          <button
            type="button"
            disabled={loading || Boolean(demoRole)}
            onClick={handleGoogleLogin}
            className="btn btn-outline w-full rounded-full gap-2 font-semibold"
          >
            <FcGoogle size={22} />
            Continue with Google
          </button>

          <p className="mt-6 text-center text-sm opacity-80">
            New to RhythmVerse?{" "}
            <Link className="text-primary font-bold hover:underline" to="/register">
              Create an Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
