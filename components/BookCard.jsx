import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";

const tagColors = [
  "bg-indigo-100 text-indigo-700",
  "bg-pink-100 text-pink-700",
  "bg-emerald-100 text-emerald-700",
  "bg-sky-100 text-sky-700",
];

const BookCard = ({ book }) => {
  const cover = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
    : "https://via.placeholder.com/300x450?text=No+Cover";

  return (
    <Card
      className="
        relative overflow-hidden
        rounded-2xl sm:rounded-3xl
        bg-white
        shadow-sm sm:shadow-md
        transition
        hover:shadow-lg
      "
    >
      {/* Image */}
      <div className="aspect-[3/4] p-2 sm:p-3">
        <div className="h-full w-full overflow-hidden rounded-2xl sm:rounded-2xl bg-gray-100">
          <img
            src={cover}
            alt={book.title}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Content */}
      <CardContent className="p-3 sm:p-4 space-y-1.5 sm:space-y-2">
        <h3 className="font-serif text-sm sm:text-base font-semibold line-clamp-2">
          {book.title}
        </h3>

        <p className="font-serif text-xs sm:text-sm text-gray-700 line-clamp-1">
          {book.author_name?.join(", ") || "Unknown author"}
        </p>

        {book.first_publish_year && (
          <p className="text-[11px] sm:text-xs text-gray-500">
            {book.first_publish_year}
          </p>
        )}

        <div className="flex flex-wrap gap-1">
          {book.subject?.slice(0, 2).map((s, i) => (
            <Badge
              key={s}
              className={`text-[9px] sm:text-[10px] ${tagColors[i % tagColors.length]}`}
            >
              {s}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default BookCard;
