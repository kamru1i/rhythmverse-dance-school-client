import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { TbFidgetSpinner } from "react-icons/tb";
import { FaCloudUploadAlt, FaLink } from "react-icons/fa";
import { AuthContext } from "../../provider/AuthProvider";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const imageHostingToken = import.meta.env.VITE_Image_Upload_Token;

const PRESET_IMAGES = [
  { label: "Ballet", url: "https://i.ibb.co/kyCZfLr/ballet-dance.jpg" },
  { label: "Hip-Hop", url: "https://i.ibb.co/P50T4yv/hip-hop-dance.jpg" },
  {
    label: "Contemporary",
    url: "https://i.ibb.co/MM46sW5/Contemporary-dance.jpg",
  },
  { label: "Latin", url: "https://i.ibb.co/0tgTsYh/latin-dance.jpg" },
  { label: "Jazz", url: "https://i.ibb.co/dkXgX2s/jaaz-dance.jpg" },
];

const CATEGORIES = [
  "Ballet",
  "Hip-Hop",
  "Contemporary",
  "Contemporary Fusion",
  "Jazz",
  "Latin",
  "Ballroom",
  "Tap",
  "Street / Urban",
  "Folk & Cultural",
  "Musical Theater",
];

async function uploadCoverImage({ uploadMode, imageUrl, selectedFile }) {
  if (uploadMode === "url") {
    if (!/^https?:\/\//i.test(imageUrl.trim())) {
      throw new Error("Please enter a valid http(s) image URL.");
    }
    return imageUrl.trim();
  }

  if (!selectedFile) {
    throw new Error("Please choose an image file to upload.");
  }

  if (!imageHostingToken) {
    throw new Error(
      "ImgBB API key is not configured. Please use Direct URL or Presets."
    );
  }

  const formData = new FormData();
  formData.append("image", selectedFile);
  const uploadRes = await fetch(
    `https://api.imgbb.com/1/upload?key=${imageHostingToken}`,
    { method: "POST", body: formData }
  );
  const imageData = await uploadRes.json();
  if (!uploadRes.ok || !imageData?.success || !imageData?.data?.display_url) {
    throw new Error(imageData?.error?.message || "ImgBB upload failed");
  }
  return imageData.data.display_url;
}

const AddClass = () => {
  const { user } = useContext(AuthContext);
  const [axiosSecure] = useAxiosSecure();
  const { register, handleSubmit, reset } = useForm();
  const [isLoading, setIsLoading] = useState(false);

  const [uploadMode, setUploadMode] = useState(
    imageHostingToken ? "imgbb" : "url"
  );
  const [imageUrl, setImageUrl] = useState(PRESET_IMAGES[0].url);
  const [selectedFile, setSelectedFile] = useState(null);
  const [filePreview, setFilePreview] = useState("");

  const handleFileChange = (event) => {
    const file = event.target.files?.[0] || null;
    if (filePreview) {
      URL.revokeObjectURL(filePreview);
    }
    setSelectedFile(file);
    setFilePreview(file ? URL.createObjectURL(file) : "");
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const resolvedUrl = await uploadCoverImage({
        uploadMode,
        imageUrl,
        selectedFile,
      });
      const classData = {
        title: data.title.trim(),
        image: resolvedUrl,
        seats: Number(data.seats),
        price: Number(data.price),
        category: data.category,
        level: data.level,
        duration: data.duration,
        studioRoom: data.studioRoom,
        schedule: [
          {
            day: data.day,
            startTime: data.startTime,
            endTime: data.endTime,
          },
        ],
        details: data.details.trim(),
        instructor: {
          name: user?.displayName || "Instructor",
          email: user?.email,
          image: user?.photoURL || "",
        },
      };

      const res = await axiosSecure.post("/classes", classData);
      if (res.data?.insertedId) {
        reset();
        if (filePreview) {
          URL.revokeObjectURL(filePreview);
        }
        setSelectedFile(null);
        setFilePreview("");
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Class submitted for admin approval",
          showConfirmButton: false,
          timer: 1600,
        });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Could not add class",
        text:
          err?.response?.data?.message ||
          err?.message ||
          "Please verify your input and try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-16 space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
          Instructor Studio
        </p>
        <h1 className="font-display text-3xl font-bold mt-1">
          Create a New Dance Class
        </h1>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="card bg-base-100 border border-base-300 shadow-sm p-6 lg:p-8 space-y-6"
      >
        {/* Image Uploader Mode Tabs */}
        <div className="space-y-3">
          <p className="text-sm font-bold">Class Cover Image</p>
          <div className="flex flex-wrap gap-2">
            {imageHostingToken && (
              <button
                type="button"
                onClick={() => setUploadMode("imgbb")}
                className={`btn btn-sm rounded-full gap-2 ${
                  uploadMode === "imgbb" ? "btn-primary" : "btn-outline"
                }`}
              >
                <FaCloudUploadAlt /> Upload Image (ImgBB)
              </button>
            )}
            <button
              type="button"
              onClick={() => setUploadMode("url")}
              className={`btn btn-sm rounded-full gap-2 ${
                uploadMode === "url" ? "btn-primary" : "btn-outline"
              }`}
            >
              <FaLink /> Direct URL / Presets
            </button>
          </div>

          {uploadMode === "url" ? (
            <div className="space-y-3">
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://..."
                className="input input-bordered w-full rounded-xl"
              />
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-xs opacity-60 font-semibold">
                  Quick presets:
                </span>
                {PRESET_IMAGES.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setImageUrl(p.url)}
                    className="badge badge-outline cursor-pointer hover:badge-primary p-2.5"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              {/^https?:\/\//i.test(imageUrl) && (
                <img
                  src={imageUrl}
                  alt="Cover preview"
                  className="h-44 w-full sm:w-80 object-cover rounded-xl border border-base-300"
                />
              )}
            </div>
          ) : (
            <div className="space-y-3">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="file-input file-input-bordered w-full rounded-xl"
              />
              {selectedFile && (
                <p className="text-xs opacity-70">
                  Selected: <strong>{selectedFile.name}</strong> (
                  {(selectedFile.size / 1024).toFixed(0)} KB)
                </p>
              )}
              {filePreview && (
                <img
                  src={filePreview}
                  alt="Selected cover preview"
                  className="h-44 w-full sm:w-80 object-cover rounded-xl border border-base-300"
                />
              )}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="text-sm font-semibold flex flex-col gap-1.5">
            Class Name*
            <input
              {...register("title", { required: true, minLength: 2 })}
              className="input input-bordered rounded-xl w-full"
              placeholder="e.g., Contemporary Floorwork Intensive"
            />
          </label>
          <label className="text-sm font-semibold flex flex-col gap-1.5">
            Dance Style / Category*
            <select
              {...register("category", { required: true })}
              className="select select-bordered rounded-xl w-full"
              defaultValue="Contemporary"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="text-sm font-semibold flex flex-col gap-1.5">
            Skill Level*
            <select
              {...register("level", { required: true })}
              className="select select-bordered rounded-xl w-full"
              defaultValue="All Levels"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="All Levels">All Levels</option>
            </select>
          </label>
          <label className="text-sm font-semibold flex flex-col gap-1.5">
            Course Duration*
            <input
              {...register("duration", { required: true })}
              defaultValue="8 Weeks"
              className="input input-bordered rounded-xl w-full"
            />
          </label>
          <label className="text-sm font-semibold flex flex-col gap-1.5">
            Studio Room*
            <select
              {...register("studioRoom", { required: true })}
              className="select select-bordered rounded-xl w-full"
              defaultValue="Studio A — Grand Hall"
            >
              <option value="Studio A — Grand Hall">Studio A — Grand Hall</option>
              <option value="Studio B — Rhythm Loft">Studio B — Rhythm Loft</option>
              <option value="Studio C — Mirrors Room">Studio C — Mirrors Room</option>
              <option value="Studio D — Stage Lab">Studio D — Stage Lab</option>
            </select>
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="text-sm font-semibold flex flex-col gap-1.5">
            Weekly Day*
            <select
              {...register("day", { required: true })}
              defaultValue="Wednesday"
              className="select select-bordered rounded-xl w-full"
            >
              {[
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ].map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-semibold flex flex-col gap-1.5">
            Start Time*
            <input
              type="time"
              defaultValue="18:00"
              {...register("startTime", { required: true })}
              className="input input-bordered rounded-xl w-full"
            />
          </label>
          <label className="text-sm font-semibold flex flex-col gap-1.5">
            End Time*
            <input
              type="time"
              defaultValue="19:30"
              {...register("endTime", { required: true })}
              className="input input-bordered rounded-xl w-full"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="text-sm font-semibold flex flex-col gap-1.5">
            Available Seats*
            <input
              {...register("seats", { required: true, min: 1, max: 1000 })}
              type="number"
              min="1"
              max="1000"
              defaultValue={25}
              className="input input-bordered rounded-xl w-full"
            />
          </label>
          <label className="text-sm font-semibold flex flex-col gap-1.5">
            Tuition Price ($)*
            <input
              {...register("price", { required: true, min: 0 })}
              type="number"
              min="0"
              step="0.01"
              defaultValue={180}
              className="input input-bordered rounded-xl w-full"
            />
          </label>
        </div>

        <label className="text-sm font-semibold flex flex-col gap-1.5">
          Class Details &amp; Objectives*
          <textarea
            {...register("details", { required: true, minLength: 10 })}
            rows="4"
            placeholder="Describe technique focus, music style, and expected outcomes..."
            className="textarea textarea-bordered rounded-xl w-full"
          />
        </label>

        <div className="flex justify-end">
          <button
            disabled={isLoading}
            type="submit"
            className="btn btn-primary rounded-full px-10"
          >
            {isLoading ? (
              <TbFidgetSpinner className="animate-spin" size={22} />
            ) : (
              "Submit for Approval"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddClass;
