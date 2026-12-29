const InstructorsCard = ({ instructor }) => {
  const { title } = instructor;
  const { name, image, email } = instructor.instructor || {};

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
        <p className="text-lg font-medium break-all">Email: {email}</p>
        <p className="text-lg font-medium">Course Name: {title}</p>
      </div>
    </div>
  );
};

export default InstructorsCard;
