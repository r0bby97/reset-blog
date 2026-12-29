interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

// Suchfeld fuer den Titel, der Wert liegt in Home
export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div>
      <label htmlFor="search">Artikel suchen</label>
      <input
        id="search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full rounded border border-gray-400 px-3 py-2"
      />
    </div>
  );
}
