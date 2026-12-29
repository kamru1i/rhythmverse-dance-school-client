import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { AuthContext } from "../../provider/AuthProvider";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAdmin from "../../hooks/useAdmin";
import useInstructor from "../../hooks/useInstructor";

const ClassesCard = ({ singleClass }) => {
  const { user } = useContext(AuthContext);
  const [axiosSecure] = useAxiosSecure();
  const [isAdmin] = useAdmin();
  const [isInstructor] = useInstructor();
  const navigate = useNavigate();

  const { _id, title, image, instructor, seats, students, price, details } =
    singleClass;
  const availableSeats = Math.max(0, (Number(seats) || 0) - (Number(students) || 0));
  const numericPrice = Number(price) || 0;
  const isDisabled = availableSeats === 0 || isAdmin || isInstructor;

  const handleSelect = async () => {
    if (!user) {
      Swal.fire({
        position: "top-end",
        icon: "error",
        title: "Please login to select a class",
        showConfirmButton: false,
        timer: 1500,
      });
      navigate("/login");
      return;
    }

    const selectedClass = {
      classId: _id,
      instructor: instructor?.name || "",
      name: title,
      image,
      price: numericPrice,
      email: user.email,
    };

    try {
      const res = await axiosSecure.post("/selected", selectedClass);
      if (res.data?.insertedId) {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Class selected",
          showConfirmButton: false,
          timer: 1500,
        });
      } else {
        Swal.fire({
          position: "top-end",
          icon: "info",
          title: "Already selected",
          showConfirmButton: false,
          timer: 1500,
        });
      }
    } catch (err) {
      Swal.fire({
        position: "top-end",
        icon: "error",
        title: err?.response?.data?.message || "Could not select class",
        showConfirmButton: false,
        timer: 1800,
      });
    }
  };

  return (
    <div
      className={`card w-full shadow-xl ${
        availableSeats === 0 ? "bg-red-200 text-gray-900" : "bg-base-100"
      }`}
    >
      <figure>
        <img
          className="h-80 w-full object-cover"
          src={image}
          alt={title || "Dance class"}
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title text-2xl font-bold">{title}</h2>
        <p className="text-lg font-medium">
          <span className="font-bold">Instructor:</span> {instructor?.name}
        </p>
        <p className="text-lg font-medium">
          <span className="font-bold">Available Seats:</span> {availableSeats}
        </p>
        <p className="text-lg font-medium">
          <span className="font-bold">Course Fee:</span> ${numericPrice}
        </p>
        <p className="text-base opacity-80">
          <span className="font-bold">Description:</span>{" "}
          {details?.substring(0, 100)}...
        </p>

        <div className="card-actions justify-end mt-2">
          <button
            type="button"
            disabled={isDisabled}
            onClick={handleSelect}
            className="px-5 py-2.5 bg-[#FDD8D6] text-gray-900 hover:bg-[#DDDCDC] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer text-base font-medium uppercase transition rounded"
          >
            {availableSeats === 0 ? "Full" : "Select"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClassesCard;
