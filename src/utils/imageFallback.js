export const DEFAULT_CLASS_IMAGE = "/images/classes/contemporary-dance.webp";
export const DEFAULT_INSTRUCTOR_IMAGE = "/images/instructors/mansiya-vp.webp";

export function handleImageError(fallbackSrc) {
  return (event) => {
    const img = event.currentTarget;
    if (!img || img.dataset.fallbackApplied === "true") {
      return;
    }
    img.dataset.fallbackApplied = "true";
    img.src = fallbackSrc;
  };
}
