export default function CategoryBar({ categories, active, onSelect, sort, onSort }) {
  return (
    <div className="category-bar">
      <div role="group" aria-label="Categories" className="category-bar__cats">
        {['All', ...categories].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => onSelect(c)}
            aria-pressed={active === c}
            className={'cat-btn' + (active === c ? ' cat-btn--active' : '')}
          >
            {c}
          </button>
        ))}
      </div>
      <label className="sort-field">
        Sort
        <select value={sort} onChange={(e) => onSort(e.target.value)}>
          <option value="default">Featured order</option>
          <option value="asc">Price: low to high</option>
          <option value="desc">Price: high to low</option>
        </select>
      </label>
    </div>
  );
}
