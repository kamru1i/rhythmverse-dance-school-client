const PopularClassCard = ({ singleClass }) => {
  const { title, image, price, students } = singleClass;

  return (
    <div className="card w-full bg-base-100 shadow-xl">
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
          Total Students: {Number(students) || 0}
        </p>
        <p className="text-lg font-medium">Course Fee: ${Number(price) || 0}</p>
      </div>
    </div>
  );
};

export default PopularClassCard;
