import { useInfiniteQuery } from "@tanstack/react-query";

const fetchBooks = async ({ pageParam = 1, query }) => {
  const res = await fetch(
    `https://openlibrary.org/search.json?q=${query}&page=${pageParam}&limit=20`
  );
  if (!res.ok) throw new Error("Failed to fetch books");
  return res.json();
};

export const useBooks = (query) => {
  return useInfiniteQuery({
    queryKey: ["books", query],
    queryFn: ({ pageParam }) =>
      fetchBooks({ pageParam, query }),

    getNextPageParam: (lastPage, allPages) => {
      if (!lastPage || !allPages) return undefined;

      const loadedBooks = allPages.length * 20;
      const totalBooks = lastPage.numFound ?? 0;

      return loadedBooks < totalBooks
        ? allPages.length + 1
        : undefined;
    },
  });
};
