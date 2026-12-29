import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const MySelectedClassCard = ({ singleClass, index, refetch }) => {
  const { name, image, email, price, _id } = singleClass;
  const [axiosSecure] = useAxiosSecure();

  const handleDelete = async (deleteClass) => {
    const confirm = await Swal.fire({
      title: "Remove selected class?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Remove",
    });

    if (!confirm.isConfirmed) return;

    try {
      const res = await axiosSecure.delete(`/selected/${deleteClass?._id}`);
      if (res.data?.deletedCount > 0) {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Removed successfully",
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
    <tr>
      <th>{index + 1}</th>
      <td>
        <img
          className="w-24 h-20 object-cover rounded-r-full rounded-b-full"
          src={image}
          alt={name || "Dance class"}
        />
      </td>
      <td>{name}</td>
      <td>{email}</td>
      <td>${Number(price) || 0}</td>
      <td>
        <button
          type="button"
          onClick={() => handleDelete(singleClass)}
          className="btn btn-sm btn-outline btn-error"
        >
          Delete
        </button>
      </td>
      <td>
        <Link
          to={`/dashboard/payment/${_id}`}
          className="btn btn-sm bg-[#FDD8D6] text-gray-900 hover:bg-[#DDDCDC]"
        >
          Pay
        </Link>
      </td>
    </tr>
  );
};

export default MySelectedClassCard;
