interface Props {
    categories: string[];
    selected: string | null;
    onSelect: (category: string | null) => void;
}

export default function CategoryFilter({ categories, onSelect, selected }: Props) {
    return (
        <div className="filter-container">
            <label htmlFor="category-select">Filter by category:</label>
            <select
                id="category-select"
                className="category-select"
                value={selected ?? ''}
                onChange={e => onSelect(e.target.value || null)}
            >
                <option value="">All</option>
                {categories.map((cat, i) => (
                    <option key={i} value={cat}>
                        {cat}
                    </option>
                ))}
            </select>
        </div>
    );
}
