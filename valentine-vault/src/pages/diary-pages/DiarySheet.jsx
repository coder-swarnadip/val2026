export default function DiarySheet({ date, pageNumber, children }) {
  return (
    <article className="diary-paper">
      <div className="diary-paper-date">{date}</div>
      <div className="diary-paper-writing">{children}</div>
      <footer className="diary-paper-footer">
        <span>Uncontrolled Thoughts</span>
        <span>{pageNumber}</span>
      </footer>
    </article>
  );
}
