function FilterBar({ search, setSearch, setType, vehicleTypes }) {
  return (
    <div className="top">
      <div>
        Search:
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div>
        Filter by Vehicle Type:
        <select onChange={e => setType(e.target.value)}>
          <option value="">All</option>
          {vehicleTypes.map(v => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default FilterBar;