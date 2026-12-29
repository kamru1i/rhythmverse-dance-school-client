import { useState } from "react";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import ManageClassesModal from "./ManageClassesModal";

const ManageClassesCard = ({ singleClass, index, refetch }) => {
  const { image, price, title, instructor, seats, status, feedback } =
    singleClass;
  const [axiosSecure] = useAxiosSecure();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const targetClassId = singleClass.classId || singleClass._id;
  const isFinalized = status === "Approved" || status === "Denied";

  const handleStatusUpdate = async (nextStatus) => {
    try {
      const res = await axiosSecure.patch(`/manageClasses/${targetClassId}`, {
        updateStatus: { status: nextStatus },
      });
      if (res.data?.updateResult?.modifiedCount > 0) {
        Swal.fire({
          position: "top-end",
          icon: nextStatus === "Approved" ? "success" : "info",
          title: nextStatus,
          showConfirmButton: false,
          timer: 1500,
        });
        refetch();
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Action failed",
        text: err?.response?.data?.message || "Could not update class status.",
      });
    }
  };

  return (
    <tr>
      <th>{index + 1}</th>
      <td>
        <img
          className="w-24 h-20 object-cover rounded-r-full rounded-b-full"
          src={image}
          alt={title || "Dance class"}
        />
      </td>
      <td>{title}</td>
      <td>{instructor?.name}</td>
      <td>{instructor?.email}</td>
      <td>{Number(seats) || 0}</td>
      <td>${Number(price) || 0}</td>
      <td>
        <span
          className={`badge font-semibold ${
            status === "Approved"
              ? "badge-success"
              : status === "Denied"
              ? "badge-error"
              : "badge-warning"
          }`}
        >
          {status}
        </span>
      </td>
      <td>
        <div className="flex flex-col gap-1.5 items-start">
          <button
            type="button"
            disabled={isFinalized}
            onClick={() => handleStatusUpdate("Approved")}
            className="badge bg-green-500 text-white font-bold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Approve
          </button>
          <button
            type="button"
            disabled={isFinalized}
            onClick={() => handleStatusUpdate("Denied")}
            className="badge bg-red-500 text-white font-bold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Deny
          </button>
          <button
            type="button"
            disabled={Boolean(feedback)}
            onClick={() => setIsModalOpen(true)}
            className="badge bg-[#FDD8D6] text-gray-900 font-bold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {feedback ? "Sent" : "Feedback"}
          </button>
        </div>

        <ManageClassesModal
          id={targetClassId}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          refetch={refetch}
        />
      </td>
    </tr>
  );
};

export default ManageClassesCard;
