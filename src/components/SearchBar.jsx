export default function SearchBar({ search, setSearch }) {
  return (
    <input
      className="search-box"
      type="text"
      placeholder="Search users by name or email..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}