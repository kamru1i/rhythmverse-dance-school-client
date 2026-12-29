import { useContext } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { AuthContext } from "../provider/AuthProvider";
import useAxiosSecure from "./useAxiosSecure";

const useWishlist = () => {
  const { user, loading } = useContext(AuthContext);
  const [axiosSecure] = useAxiosSecure();
  const queryClient = useQueryClient();

  const { data: wishlist = [], isPending } = useQuery({
    queryKey: ["wishlist", user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get("/wishlist");
      return res.data;
    },
  });

  const wishlistIds = new Set(wishlist.map((item) => String(item.classId)));

  const addMutation = useMutation({
    mutationFn: async (classId) => {
      const res = await axiosSecure.post("/wishlist", { classId });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["wishlist", user?.email] });
    },
  });

  const removeMutation = useMutation({
    mutationFn: async (classId) => {
      const res = await axiosSecure.delete(`/wishlist/${classId}`);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["wishlist", user?.email] });
    },
  });

  const isWishlisted = (classId) => wishlistIds.has(String(classId));

  const toggleWishlist = async (classId) => {
    if (!user) {
      Swal.fire({
        position: "top-end",
        icon: "info",
        title: "Please login to save classes",
        showConfirmButton: false,
        timer: 1500,
      });
      return false;
    }

    try {
      if (isWishlisted(classId)) {
        await removeMutation.mutateAsync(classId);
        Swal.fire({
          position: "top-end",
          icon: "info",
          title: "Removed from wishlist",
          showConfirmButton: false,
          timer: 1200,
        });
      } else {
        await addMutation.mutateAsync(classId);
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Saved to wishlist",
          showConfirmButton: false,
          timer: 1200,
        });
      }
      return true;
    } catch (err) {
      Swal.fire({
        position: "top-end",
        icon: "error",
        title: err?.response?.data?.message || "Could not update wishlist",
        showConfirmButton: false,
        timer: 1500,
      });
      return false;
    }
  };

  return {
    wishlist,
    wishlistCount: wishlist.length,
    isPending,
    isWishlisted,
    toggleWishlist,
    isToggling: addMutation.isPending || removeMutation.isPending,
  };
};

export default useWishlist;
