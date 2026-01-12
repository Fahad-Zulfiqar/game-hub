import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ChapterViewer() {
  const [chapter, setChapter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);

  useEffect(() => {
    async function fetchChapter() {
      try {
        const res = await fetch(
          `http://localhost:5050/api/chapter/01J76XZ6W3FXV8WZ1G4V7GRB5T`
        );
        const json = await res.json();
        if (json.success) setChapter(json.data);
        else setError("Failed to load chapter data.");
      } catch (err) {
        setError("Server request failed.");
      } finally {
        setLoading(false);
      }
    }

    fetchChapter();
  }, []);

  if (loading) return <div className="text-center py-6">Loading...</div>;
  if (error)
    return <div className="text-center py-6 text-red-500">{error}</div>;

  const goNext = () => {
    if (currentPage < chapter.images.length - 1)
      setCurrentPage(currentPage + 1);
  };

  const goPrev = () => {
    if (currentPage > 0) setCurrentPage(currentPage - 1);
  };

  const jumpToPage = (index) => {
    setCurrentPage(index);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-3xl mx-auto py-6 px-3">
      {/* Title */}
      <h1 className="text-xl font-bold text-center mb-4">{chapter.title}</h1>

      {/* Page Navigation Controls */}
      <div className="flex items-center justify-between w-full mb-4">
        <button
          onClick={goPrev}
          disabled={currentPage === 0}
          className="p-2 disabled:opacity-40"
        >
          <ChevronLeft size={28} />
        </button>

        {/* Page Index Dropdown */}
        <select
          value={currentPage}
          onChange={(e) => jumpToPage(Number(e.target.value))}
          className="px-3 py-1 bg-base-300 rounded"
        >
          {chapter.images.map((_, i) => (
            <option key={i} value={i}>
              Page {i + 1}
            </option>
          ))}
        </select>

        <button
          onClick={goNext}
          disabled={currentPage === chapter.images.length - 1}
          className="p-2 disabled:opacity-40"
        >
          <ChevronRight size={28} />
        </button>
      </div>

      {/* Webtoon Style Full Vertical Viewer */}
      <div className="w-full flex flex-col gap-4">
        <img
          src={chapter.images[currentPage]}
          alt={`Page ${currentPage + 1}`}
          className="w-full object-contain rounded shadow"
          loading="lazy"
        />
      </div>
    </div>
  );
}
