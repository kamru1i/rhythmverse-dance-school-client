import { lazy } from "react";

const CHUNK_RELOAD_KEY = "rhythmverse-chunk-reload";

function lazyWithRetry(importer) {
  return lazy(async () => {
    try {
      const module = await importer();
      sessionStorage.removeItem(CHUNK_RELOAD_KEY);
      return module;
    } catch (error) {
      if (!sessionStorage.getItem(CHUNK_RELOAD_KEY)) {
        sessionStorage.setItem(CHUNK_RELOAD_KEY, "1");
        window.location.reload();
        return new Promise(() => {});
      }
      sessionStorage.removeItem(CHUNK_RELOAD_KEY);
      throw error;
    }
  });
}

export const Home = lazyWithRetry(() => import("../Pages/Home/Home"));
export const Classes = lazyWithRetry(() => import("../Pages/Classes/Classes"));
export const ClassDetails = lazyWithRetry(() =>
  import("../Pages/Classes/ClassDetails")
);
export const Instructors = lazyWithRetry(() =>
  import("../Pages/Instructors/Instructors")
);
export const InstructorProfile = lazyWithRetry(() =>
  import("../Pages/Instructors/InstructorProfile")
);
export const Schedule = lazyWithRetry(() =>
  import("../Pages/Schedule/Schedule")
);
export const Login = lazyWithRetry(() => import("../Pages/Login/Login"));
export const Register = lazyWithRetry(() => import("../Pages/Login/Register"));
export const ErrorPage = lazyWithRetry(() => import("../Pages/Error/Error"));
export const Dashboard = lazyWithRetry(() =>
  import("../Pages/Shared/Dashboard")
);
export const MySelectedClass = lazyWithRetry(() =>
  import("../Pages/StudentDashboard/MySelectedClass")
);
export const MyEnrolledClass = lazyWithRetry(() =>
  import("../Pages/StudentDashboard/MyEnrolledClass")
);
export const Wishlist = lazyWithRetry(() =>
  import("../Pages/StudentDashboard/Wishlist")
);
export const Payment = lazyWithRetry(() =>
  import("../Pages/StudentDashboard/Payment")
);
export const PaymentHistory = lazyWithRetry(() =>
  import("../Pages/StudentDashboard/PaymentHistory")
);
export const InstructorOverview = lazyWithRetry(() =>
  import("../Pages/InstructorDashboard/InstructorOverview")
);
export const AddClass = lazyWithRetry(() =>
  import("../Pages/InstructorDashboard/AddClass")
);
export const MyClasses = lazyWithRetry(() =>
  import("../Pages/InstructorDashboard/MyClasses")
);
export const UpdateMyClasses = lazyWithRetry(() =>
  import("../components/MyClassesCard/UpdateMyClasses")
);
export const AdminOverview = lazyWithRetry(() =>
  import("../Pages/AdminDashboard/AdminOverview")
);
export const ManageClasses = lazyWithRetry(() =>
  import("../Pages/AdminDashboard/ManageClasses")
);
export const ManageUsers = lazyWithRetry(() =>
  import("../Pages/AdminDashboard/ManageUsers")
);
