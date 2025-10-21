export default function TodoFilters({ setFilter, setSearch }) {
  return (
    <div style={{ margin: "1em 0" }}>
      <button onClick={() => setFilter("all")}>All</button>
      <button onClick={() => setFilter("done")}>Done</button>
      <button onClick={() => setFilter("pending")}>Pending</button>
      <input
        placeholder="Search tasks"
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}