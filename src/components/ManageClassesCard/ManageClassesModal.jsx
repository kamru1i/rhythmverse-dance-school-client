import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const ManageClassesModal = ({ id, isOpen, onClose, refetch }) => {
  const [axiosSecure] = useAxiosSecure();
  const { register, handleSubmit, reset } = useForm();

  if (!isOpen) {
    return null;
  }

  const onSubmit = async (data) => {
    try {
      const res = await axiosSecure.put(`/updateFeedback/${id}`, {
        feedback: data.feedback.trim(),
      });
      if (res.data?.classesResult?.modifiedCount > 0) {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Feedback Sent",
          showConfirmButton: false,
          timer: 1500,
        });
        reset();
        onClose();
        refetch();
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Could not send feedback",
        text: err?.response?.data?.message || "Please try again.",
      });
    }
  };

  return (
    <div className="modal modal-open" role="dialog" aria-modal="true">
      <div className="modal-box">
        <h3 className="font-bold text-lg mb-4">Send Feedback</h3>
        <form onSubmit={handleSubmit(onSubmit)}>
          <textarea
            className="textarea textarea-bordered border-2 border-[#FDD8D6] w-full"
            {...register("feedback", { required: true, minLength: 2 })}
            placeholder="Write your feedback..."
            rows="5"
            required
          />

          <div className="modal-action">
            <button type="button" onClick={onClose} className="btn btn-ghost">
              Cancel
            </button>
            <button
              type="submit"
              className="btn bg-[#FDD8D6] text-gray-900 hover:bg-[#DDDCDC]"
            >
              Send
            </button>
          </div>
        </form>
      </div>
      <div className="modal-backdrop" onClick={onClose} />
    </div>
  );
};

export default ManageClassesModal;
