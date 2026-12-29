import { lazy } from "react";

export const Home = lazy(() => import("../Pages/Home/Home"));
export const Classes = lazy(() => import("../Pages/Classes/Classes"));
export const ClassDetails = lazy(() => import("../Pages/Classes/ClassDetails"));
export const Instructors = lazy(() =>
  import("../Pages/Instructors/Instructors")
);
export const InstructorProfile = lazy(() =>
  import("../Pages/Instructors/InstructorProfile")
);
export const Schedule = lazy(() => import("../Pages/Schedule/Schedule"));
export const Login = lazy(() => import("../Pages/Login/Login"));
export const Register = lazy(() => import("../Pages/Login/Register"));
export const ErrorPage = lazy(() => import("../Pages/Error/Error"));
export const Dashboard = lazy(() => import("../Pages/Shared/Dashboard"));
export const MySelectedClass = lazy(() =>
  import("../Pages/StudentDashboard/MySelectedClass")
);
export const MyEnrolledClass = lazy(() =>
  import("../Pages/StudentDashboard/MyEnrolledClass")
);
export const Wishlist = lazy(() =>
  import("../Pages/StudentDashboard/Wishlist")
);
export const Payment = lazy(() => import("../Pages/StudentDashboard/Payment"));
export const PaymentHistory = lazy(() =>
  import("../Pages/StudentDashboard/PaymentHistory")
);
export const InstructorOverview = lazy(() =>
  import("../Pages/InstructorDashboard/InstructorOverview")
);
export const AddClass = lazy(() =>
  import("../Pages/InstructorDashboard/AddClass")
);
export const MyClasses = lazy(() =>
  import("../Pages/InstructorDashboard/MyClasses")
);
export const UpdateMyClasses = lazy(() =>
  import("../components/MyClassesCard/UpdateMyClasses")
);
export const AdminOverview = lazy(() =>
  import("../Pages/AdminDashboard/AdminOverview")
);
export const ManageClasses = lazy(() =>
  import("../Pages/AdminDashboard/ManageClasses")
);
export const ManageUsers = lazy(() =>
  import("../Pages/AdminDashboard/ManageUsers")
);
