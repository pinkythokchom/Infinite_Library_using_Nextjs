"use client";

import { useState, useEffect, useRef } from "react";
import { Search } from "lucide-react";
import SearchBar from "../components/SearchBar";
import { useBooks } from "../hooks/useBooks";
import BookGrid from "../components/BookGrid";
import SkeletonGrid from "../components/SkeletonGrid";
import useDebounce from "../hooks/useDebounce";
import FilterChips from "../components/FilterChips";

const Library = () => {
  const [query, setQuery] = useState("");
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [activeFilter, setActiveFilter] = useState("science");
  const sentinelRef = useRef(null);

  const effectiveQuery =
    query.trim() !== ""
      ? query.trim()
      : activeFilter || "science";

  const debouncedQuery = useDebounce(effectiveQuery, 400);

  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useBooks(debouncedQuery);

  const books = data?.pages?.flatMap((page) => page.docs) ?? [];

  useEffect(() => {
    if (!hasNextPage || !sentinelRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { rootMargin: "300px" }
    );

    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 via-gray-300 gray-300">
      <header
        className="
          sticky top-0 z-40 
          md:fixed md:top-0 md:inset-x-0 md:z-40
          bg-white
          md:bg-white/70 md:backdrop-blur-xl
          border-b border-black/10
        "
      >
        <div
          className="
            max-w-7xl mx-auto
            px-4 py-2
            md:px-4 md:py-2
            space-y-3 md:space-y-4
          "
        >
          <div className="flex items-center justify-between md:block">
            <h1
              className="
                font-black uppercase tracking-tight
                text-lg md:text-4xl
                bg-gradient-to-r from-indigo-700 via-slate-700 to-gray-600
                bg-clip-text text-transparent
              "
            >
              Infinite Open Library Explorer
            </h1>
            <button
              className="md:hidden p-2"
              onClick={() => setShowMobileSearch((p) => !p)}
            >
              <Search size={20} />
            </button>
          </div>

          {showMobileSearch && (
            <SearchBar
              value={query}
              onChange={(value) => {
                setQuery(value);

                if (value.trim()) {
                  setActiveFilter("");
                }

                if (value === "") {
                  setShowMobileSearch(false);
                }
              }}
            />
          )}

          <div className="hidden md:flex md:flex-row gap-4">
            <SearchBar
              value={query}
              onChange={(value) => {
                setQuery(value);
                if (value.trim()) setActiveFilter("");
              }}
            />

            <FilterChips
              active={activeFilter}
              onSelect={(value) => {
                setActiveFilter(value);
                setQuery("");
              }}
            />
          </div>

          <div className="md:hidden overflow-x-auto">
            <FilterChips
              active={activeFilter}
              onSelect={(value) => {
                setActiveFilter(value);
                setQuery("");
                setShowMobileSearch(false);
              }}
            />
          </div>
        </div>
      </header>

      <main
        className="
          max-w-7xl mx-auto
          px-4 md:px-15
          pt-4 md:pt-40
          pb-12 
          sm:mb-30
          space-y-8 md:space-y-12
        "
      >
        {isLoading && <SkeletonGrid count={10} />}

        {isError && (
          <p className="text-center text-red-500">
            Error loading books
          </p>
        )}

        {!isLoading && books.length > 0 && (
          <BookGrid books={books} />
        )}

        {isFetchingNextPage && <SkeletonGrid count={5} />}

        {hasNextPage && <div ref={sentinelRef} className="h-12" />}
      </main>
    </div>
  );
};

export default Library;
