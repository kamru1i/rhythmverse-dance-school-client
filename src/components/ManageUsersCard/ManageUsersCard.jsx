import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import avatarImg from "../../assets/avatar-login.webp";

const ManageUsersCard = ({ user, refetch, index }) => {
  const [axiosSecure] = useAxiosSecure();
  const { image, name, email, role, _id } = user;

  const updateUserRole = async (nextRole, label) => {
    try {
      const res = await axiosSecure.patch(`/user/${_id}`, { role: nextRole });
      if (res.data?.modifiedCount > 0) {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: `User updated as ${label}`,
          showConfirmButton: false,
          timer: 1500,
        });
        refetch();
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Role update failed",
        text: err?.response?.data?.message || "Please try again.",
      });
    }
  };

  return (
    <tr>
      <th>{index + 1}</th>
      <td>
        <img
          referrerPolicy="no-referrer"
          className="w-14 h-14 rounded-full object-cover"
          src={image || avatarImg}
          alt={name || "User avatar"}
        />
      </td>
      <td>{name}</td>
      <td>{email}</td>
      <td className="capitalize font-semibold">{role}</td>
      <td>
        <button
          type="button"
          disabled={role === "instructor"}
          onClick={() => updateUserRole("instructor", "Instructor")}
          className="badge bg-[#FDD8D6] text-gray-900 font-bold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed p-3"
        >
          Make Instructor
        </button>
      </td>
      <td>
        <button
          type="button"
          disabled={role === "admin"}
          onClick={() => updateUserRole("admin", "Admin")}
          className="badge bg-green-500 text-white font-bold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed p-3"
        >
          Make Admin
        </button>
      </td>
    </tr>
  );
};

export default ManageUsersCard;
