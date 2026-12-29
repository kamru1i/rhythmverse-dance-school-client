const MyEnrolledClassCard = ({ singleClass, index }) => {
  const { name, image, email, price, date } = singleClass;

  return (
    <tr>
      <th>{index + 1}</th>
      <td>
        <img
          className="w-24 h-20 object-cover rounded-r-full rounded-b-full"
          src={image}
          alt={name || "Enrolled class"}
        />
      </td>
      <td>{name}</td>
      <td>{email}</td>
      <td>${Number(price) || 0}</td>
      <td>{date}</td>
      <td>
        <span className="badge badge-success text-white font-semibold">
          Successful
        </span>
      </td>
    </tr>
  );
};

export default MyEnrolledClassCard;
