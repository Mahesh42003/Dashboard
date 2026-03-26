import { useNavigate } from "react-router-dom";

export default function UserTable({ users, onSort, sortField, order }) {
  const navigate = useNavigate();

  const getIndicator = (field) => {
    if (sortField !== field) return "";
    return order === "asc" ? "▲" : "▼";
  };

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th onClick={() => onSort("name")}>
              Name <span className="sort-indicator">{getIndicator("name")}</span>
            </th>
            <th>Email</th>
            <th>Phone</th>
            <th onClick={() => onSort("company")}>
              Company <span className="sort-indicator">{getIndicator("company")}</span>
            </th>
          </tr>
        </thead>

        <tbody>
          {users.map(user => (
            <tr key={user.id} onClick={() => navigate(`/user/${user.id}`)}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.company.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}