import css from "./SearchBox.module.css";

interface SearchBoxProps {
  onSearch: (value: string) => void;
}

export function SearchBox({ onSearch }: SearchBoxProps) {
  return (
    <input
      onChange={(event) => onSearch(event.target.value)}
      className={css.input}
      type="text"
      placeholder="Search notes"
    />
  );
}
