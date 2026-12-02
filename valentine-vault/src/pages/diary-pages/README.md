# Adding diary pages

Create a new file named `DiaryPage3.jsx` in this folder (then `DiaryPage4.jsx`, and so on). The diary finds these files automatically and sorts them by page number, so `Diary.jsx` does not need editing.

Copy this structure and replace the date and text:

```jsx
import DiarySheet from "./DiarySheet";

export default function DiaryPage3({ pageNumber }) {
  return (
    <DiarySheet date="03/12/2026" pageNumber={pageNumber}>
      <p>Your diary text goes here.</p>
    </DiarySheet>
  );
}
```

Use more `<p>` elements for paragraphs. If an entry continues onto another sheet, put its remaining text in the next numbered page file.
