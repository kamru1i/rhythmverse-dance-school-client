import { Link } from "react-router-dom";
import { FaHeart, FaTrashAlt } from "react-icons/fa";
import useWishlist from "../../hooks/useWishlist";
import ClassesCard from "../../components/ClassesCard/ClassesCard";
import { CardSkeletonGrid } from "../../components/Skeletons/Skeletons";

const Wishlist = () => {
  const { wishlist, isPending, toggleWishlist } = useWishlist();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
            Saved For Later
          </p>
          <h1 className="font-display text-3xl font-bold mt-1 flex items-center gap-2">
            <FaHeart className="text-primary" size={24} /> My Wishlist
          </h1>
        </div>
        <Link to="/classes" className="btn btn-outline btn-sm rounded-full">
          Browse More Classes
        </Link>
      </div>

      {isPending ? (
        <CardSkeletonGrid count={3} />
      ) : wishlist.length === 0 ? (
        <div className="card bg-base-100 border border-base-300 p-12 text-center space-y-3">
          <p className="font-display text-2xl font-bold">
            Your wishlist is empty
          </p>
          <p className="text-sm opacity-70">
            Tap the heart icon on any dance class to save it here.
          </p>
          <Link
            to="/classes"
            className="btn btn-primary btn-sm rounded-full mx-auto"
          >
            Explore Classes
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlist.map((item) => (
            <div key={item._id} className="space-y-2">
              <ClassesCard singleClass={item.classData} />
              <button
                type="button"
                onClick={() => toggleWishlist(item.classId)}
                className="btn btn-ghost btn-xs text-error gap-1 w-full"
              >
                <FaTrashAlt /> Remove from Wishlist
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
