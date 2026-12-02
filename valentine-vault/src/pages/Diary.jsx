import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import "./Diary.css";

// New DiaryPageN.jsx files in this folder are added to the diary automatically.
const diaryPages = Object.entries(import.meta.glob("./diary-pages/DiaryPage*.jsx", { eager: true }))
  .map(([path, module]) => ({
    pageNumber: Number(path.match(/DiaryPage(\d+)\.jsx$/)?.[1]),
    Component: module.default,
  }))
  .filter((page) => Number.isFinite(page.pageNumber) && page.Component)
  .sort((first, second) => first.pageNumber - second.pageNumber);

export default function Diary() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const currentPage = diaryPages[pageIndex];
  const CurrentPage = currentPage?.Component;

  return (
    <main className="diary-root">
      <header className="diary-toolbar">
        <button type="button" className="diary-text-button" onClick={() => navigate("/")}>
          <ArrowLeft size={17} aria-hidden="true" />
          <span>Home</span>
        </button>
        <span className="diary-toolbar-title">Uncontrolled Thoughts</span>
        {isOpen ? (
          <button type="button" className="diary-text-button diary-cover-link" onClick={() => setIsOpen(false)}>
            <BookOpen size={17} aria-hidden="true" />
            <span>Cover</span>
          </button>
        ) : <span className="diary-toolbar-spacer" />}
      </header>

      {!isOpen ? (
        <section className="diary-cover-stage" aria-label="Diary cover">
          <div className="diary-cover">
            <div className="diary-cover-border">
              <div className="diary-cover-copy">
                <p className="diary-cover-label">PERSONAL DIARY</p>
                <div className="diary-cover-rule" />
                <h1>Uncontrolled<br />Thoughts</h1>
                <p className="diary-cover-author">— Swarnadip Sarkar</p>
                <div className="diary-cover-rule diary-cover-rule-bottom" />
              </div>
            </div>
          </div>
          <button type="button" className="diary-open-button" onClick={() => setIsOpen(true)}>
            <span>Open diary</span>
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        </section>
      ) : (
        <section className="diary-reading-stage" aria-label="Diary pages">
          {CurrentPage && <CurrentPage pageNumber={currentPage.pageNumber} />}
          {diaryPages.length > 1 && (
            <nav className="diary-page-navigation" aria-label="Diary page navigation">
              <button
                type="button"
                className="diary-page-button"
                onClick={() => setPageIndex((index) => Math.max(0, index - 1))}
                disabled={pageIndex === 0}
              >
                <ChevronLeft size={18} aria-hidden="true" />
                <span>Previous</span>
              </button>
              <span className="diary-page-count">Page {currentPage.pageNumber} of {diaryPages.length}</span>
              <button
                type="button"
                className="diary-page-button"
                onClick={() => setPageIndex((index) => Math.min(diaryPages.length - 1, index + 1))}
                disabled={pageIndex >= diaryPages.length - 1}
              >
                <span>Next</span>
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </nav>
          )}
        </section>
      )}
    </main>
  );
}
