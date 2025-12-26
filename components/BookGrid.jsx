"use client";

import BookCard from "./BookCard";

const BookGrid = ({ books }) => {
  return (
    <div
      className="
        grid
        grid-cols-2             
        sm:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-4
        xl:grid-cols-5
        gap-4                   
        sm:gap-6
        md:gap-8
        px-3                    
        sm:px-0
      "
    >
      {books.map((book) => (
        <BookCard key={book.key} book={book} />
      ))}
    </div>
  );
};

export default BookGrid;
