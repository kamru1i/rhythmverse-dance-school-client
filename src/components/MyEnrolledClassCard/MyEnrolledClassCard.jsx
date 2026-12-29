import { Link } from "react-router-dom";
import { FaAward, FaStar } from "react-icons/fa";

const MyEnrolledClassCard = ({ singleClass, index, onOpenCertificate }) => {
  const { name, image, price, date, classId } = singleClass;

  return (
    <tr>
      <th>{index + 1}</th>
      <td>
        <img
          className="w-20 h-16 object-cover rounded-xl"
          src={image}
          alt={name || "Enrolled class"}
        />
      </td>
      <td className="font-semibold">{name}</td>
      <td>${Number(price) || 0}</td>
      <td className="text-xs lg:text-sm">{date}</td>
      <td>
        <span className="badge badge-success text-white font-semibold">
          Enrolled
        </span>
      </td>
      <td>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onOpenCertificate?.(singleClass)}
            className="btn btn-xs btn-primary rounded-full gap-1"
          >
            <FaAward /> Certificate
          </button>
          {classId && (
            <Link
              to={`/classes/${classId}`}
              className="btn btn-xs btn-outline rounded-full gap-1"
            >
              <FaStar /> Review
            </Link>
          )}
        </div>
      </td>
    </tr>
  );
};

export default MyEnrolledClassCard;
