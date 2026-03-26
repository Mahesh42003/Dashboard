import { useEffect, useState } from "react";
import UserTable from "../components/UserTable";
import SearchBar from "../components/SearchBar";
import './style.css'

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState("");
  const [order, setOrder] = useState("asc");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  );

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (!sortField) return 0;

    let valA = sortField === "company" ? a.company.name : a.name;
    let valB = sortField === "company" ? b.company.name : b.name;

    return order === "asc"
      ? valA.localeCompare(valB)
      : valB.localeCompare(valA);
  });

  const handleSort = (field) => {
    if (sortField === field) {
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setOrder("asc");
    }
  };

  return (
    <div className="container">
      <h1 className="title">User Directory</h1>

      <SearchBar search={search} setSearch={setSearch} />

      <UserTable
        users={sortedUsers}
        onSort={handleSort}
        sortField={sortField}
        order={order}
      />
    </div>
  );
}