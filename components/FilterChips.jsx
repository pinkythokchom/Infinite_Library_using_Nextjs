import { Badge } from "./ui/badge";

const filters = [
  "Science",
  "Mathematics",
  "History",
  "Biology",
  "Astronomy",
];

const FilterChips = ({ active, onSelect }) => {
  return (
    <div className="flex flex-wrap gap-3">
      {filters.map((filter) => (
        <Badge
          key={filter}
          onClick={() => onSelect(filter)}
          className={`
            font-serif
            cursor-pointer px-4 py-1.5 rounded-full
            text-s font-medium
            transition-all duration-300
            hover:-translate-y-0.5 hover:shadow-md
            ${
              active === filter
                ? "bg-gradient-to-r from-indigo-600 to-pink-600 text-white shadow-lg"
                : "bg-white/70 text-gray-700 hover:bg-indigo-100"
            }
          `}
        >
          {filter}
        </Badge>
      ))}
    </div>
  );
};

export default FilterChips;
