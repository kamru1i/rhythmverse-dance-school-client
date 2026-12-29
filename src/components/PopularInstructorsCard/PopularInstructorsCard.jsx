const PopularInstructorsCard = ({ instructor }) => {
  const { seats, students, price } = instructor;
  const { name, image } = instructor.instructor || {};
  const availableSeats = Math.max(0, (Number(seats) || 0) - (Number(students) || 0));

  return (
    <div className="card w-full bg-base-100 shadow-xl">
      <figure>
        <img
          referrerPolicy="no-referrer"
          className="h-80 w-full object-cover"
          src={image}
          alt={name || "Dance instructor"}
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title text-2xl font-bold">{name}</h2>
        <p className="text-lg font-medium">Available Seats: {availableSeats}</p>
        <p className="text-lg font-medium">Course Fee: ${Number(price) || 0}</p>
      </div>
    </div>
  );
};

export default PopularInstructorsCard;
