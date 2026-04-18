import React from 'react'

function UserCard({ title, desc }) {
  return (
    <div className="user-card">
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}
export default UserCard
