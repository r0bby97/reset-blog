// Muss zu den Kategorien in db.json passen
const categories = [
  "Training",
  "Ernährung",
  "Rezepte",
  "Erholung",
  "Motivation",
];

interface CategoryFilterProps {
  value: string;
  onChange: (value: string) => void;
}

// Auswahlfeld, das die Artikel nach Kategorie filtert
export default function CategoryFilter({
  value,
  onChange,
}: CategoryFilterProps) {
  return (
    <div>
      <label htmlFor="category">Kategorie</label>
      <select
        id="category"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full rounded border border-gray-400 px-3 py-2"
      >
        <option value="">Alle Kategorien</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
}
