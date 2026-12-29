import { Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import Main from "../Layouts/Main";
import PrivateRoute from "./PrivateRoute";
import AdminRoute from "./AdminRoute";
import InstructorRoute from "./InstructorRoute";
import DashboardRedirect from "./DashboardRedirect";
import { PageSkeleton } from "../components/Skeletons/Skeletons";
import {
  Home,
  Classes,
  ClassDetails,
  Instructors,
  InstructorProfile,
  Schedule,
  Login,
  Register,
  ErrorPage,
  Dashboard,
  MySelectedClass,
  MyEnrolledClass,
  Wishlist,
  Payment,
  PaymentHistory,
  InstructorOverview,
  AddClass,
  MyClasses,
  UpdateMyClasses,
  AdminOverview,
  ManageClasses,
  ManageUsers,
} from "./lazyPages";

const withSuspense = (node) => (
  <Suspense fallback={<PageSkeleton />}>{node}</Suspense>
);

const router = createBrowserRouter([
  {
    path: "/",
    errorElement: withSuspense(<ErrorPage />),
    element: <Main />,
    children: [
      {
        path: "/",
        element: withSuspense(<Home />),
      },
      {
        path: "/classes",
        element: withSuspense(<Classes />),
      },
      {
        path: "/classes/:id",
        element: withSuspense(<ClassDetails />),
      },
      {
        path: "/instructors",
        element: withSuspense(<Instructors />),
      },
      {
        path: "/instructors/:email",
        element: withSuspense(<InstructorProfile />),
      },
      {
        path: "/schedule",
        element: withSuspense(<Schedule />),
      },
    ],
  },
  {
    path: "/login",
    element: withSuspense(<Login />),
  },
  {
    path: "/register",
    element: withSuspense(<Register />),
  },
  {
    path: "/dashboard",
    errorElement: withSuspense(<ErrorPage />),
    element: (
      <PrivateRoute>
        {withSuspense(<Dashboard />)}
      </PrivateRoute>
    ),
    children: [
      {
        index: true,
        element: <DashboardRedirect />,
      },
      {
        path: "mySelectedClass",
        element: withSuspense(<MySelectedClass />),
      },
      {
        path: "myEnrolledClass",
        element: withSuspense(<MyEnrolledClass />),
      },
      {
        path: "wishlist",
        element: withSuspense(<Wishlist />),
      },
      {
        path: "payment/:id",
        element: withSuspense(<Payment />),
      },
      {
        path: "paymentHistory",
        element: withSuspense(<PaymentHistory />),
      },
      {
        path: "instructorOverview",
        element: (
          <InstructorRoute>
            {withSuspense(<InstructorOverview />)}
          </InstructorRoute>
        ),
      },
      {
        path: "addClass",
        element: (
          <InstructorRoute>
            {withSuspense(<AddClass />)}
          </InstructorRoute>
        ),
      },
      {
        path: "myClasses",
        element: (
          <InstructorRoute>
            {withSuspense(<MyClasses />)}
          </InstructorRoute>
        ),
      },
      {
        path: "updateClass/:id",
        element: (
          <InstructorRoute>
            {withSuspense(<UpdateMyClasses />)}
          </InstructorRoute>
        ),
      },
      {
        path: "adminOverview",
        element: (
          <AdminRoute>
            {withSuspense(<AdminOverview />)}
          </AdminRoute>
        ),
      },
      {
        path: "manageClasses",
        element: (
          <AdminRoute>
            {withSuspense(<ManageClasses />)}
          </AdminRoute>
        ),
      },
      {
        path: "manageUsers",
        element: (
          <AdminRoute>
            {withSuspense(<ManageUsers />)}
          </AdminRoute>
        ),
      },
    ],
  },
]);

export default router;
