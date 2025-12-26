import SkeletonCard from "./SkeletonCard";

const SkeletonGrid = ({ count = 10 }) => {
  return (
    <div
      className="
        grid
        grid-cols-2          
        sm:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-4
        xl:grid-cols-5
        gap-4 sm:gap-8
        px-2 sm:px-0
      "
    >
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
};

export default SkeletonGrid;

