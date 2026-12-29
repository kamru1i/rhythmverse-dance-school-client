import { FaEdit, FaTrashAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const MyClassesCard = ({ classes, refetch }) => {
  const {
    title,
    details,
    image,
    price,
    seats,
    students,
    status,
    _id,
    feedback,
  } = classes;

  const [axiosSecure] = useAxiosSecure();

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Delete this class?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Yes, delete",
    });

    if (!confirm.isConfirmed) return;

    try {
      const res = await axiosSecure.delete(`/myClasses/${id}`);
      if (res.data?.deletedCount > 0) {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Class deleted",
          showConfirmButton: false,
          timer: 1500,
        });
        refetch();
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Delete failed",
        text: err?.response?.data?.message || "Please try again.",
      });
    }
  };

  return (
    <div className="card lg:card-side border border-base-300 bg-base-100 shadow-xl overflow-hidden">
      <figure className="lg:w-80 shrink-0">
        <img
          className="w-full h-64 lg:h-full object-cover"
          src={image}
          alt={title || "Dance class"}
        />
      </figure>
      <div className="card-body">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="card-title text-2xl">{title}</h2>
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold">
              Students: {Number(students) || 0}
            </span>
            <span
              className={`badge font-semibold ${
                status === "Approved"
                  ? "badge-success"
                  : status === "Denied"
                  ? "badge-error"
                  : "bg-[#FDD8D6] text-gray-900"
              }`}
            >
              {status}
            </span>
          </div>
        </div>

        <p className="text-base opacity-80">{details}</p>
        <div className="flex flex-wrap gap-6 text-base">
          <p>
            <span className="font-bold">Price:</span> ${Number(price) || 0}
          </p>
          <p>
            <span className="font-bold">Total Seats:</span> {Number(seats) || 0}
          </p>
        </div>

        {(status === "Denied" || status === "Approved") && feedback && (
          <p className="text-sm opacity-75">
            [<span className="font-bold">Feedback:</span> {feedback}]
          </p>
        )}

        <div className="card-actions justify-end items-center gap-3 mt-4">
          <button
            type="button"
            onClick={() => handleDelete(_id)}
            className="btn btn-sm btn-outline btn-error inline-flex items-center gap-2"
          >
            <FaTrashAlt />
            Delete
          </button>
          {status === "Denied" ? (
            <button
              type="button"
              disabled
              className="btn btn-sm bg-[#FDD8D6] text-gray-900 opacity-50"
            >
              <FaEdit />
              Edit
            </button>
          ) : (
            <Link
              to={`/dashboard/updateClass/${_id}`}
              className="btn btn-sm inline-flex items-center gap-2 bg-[#FDD8D6] text-gray-900 hover:bg-[#DDDCDC]"
            >
              <FaEdit />
              Edit
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyClassesCard;
