import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [id]);

  if (!user) return <p className="container">Loading...</p>;

  return (
    <div className="container">
      <Link to="/" className="back-btn">← Back</Link>

      <div className="card">
        <h2>{user.name}</h2>

        <p><span className="label">Email:</span> {user.email}</p>
        <p><span className="label">Phone:</span> {user.phone}</p>
        <p><span className="label">Username:</span> {user.username}</p>

        <div className="section">
          <h3>Company</h3>
          <p>{user.company.name}</p>
        </div>

        <div className="section">
          <h3>Address</h3>
          <p>{user.address.street}, {user.address.city}</p>
        </div>
      </div>
    </div>
  );
}