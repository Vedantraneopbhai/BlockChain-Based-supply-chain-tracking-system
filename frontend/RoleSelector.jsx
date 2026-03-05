import React, { useState } from 'react';

const roles = ["manufacturer", "distributor", "retailer", "customer"];

const RoleSelector = ({ onRoleSelect }) => {
  const [selected, setSelected] = useState(roles[0]);

  return (
    <div style={{ marginBottom: '2rem' }}>
      <label style={{ color: '#fff', fontWeight: 'bold' }}>Select Role:</label>
      <select
        value={selected}
        onChange={e => {
          setSelected(e.target.value);
          onRoleSelect(e.target.value);
        }}
        style={{ marginLeft: '1rem', padding: '0.5rem', borderRadius: '8px', background: '#222', color: '#fff', border: '1px solid #555' }}
      >
        {roles.map(role => (
          <option key={role} value={role}>{role.charAt(0).toUpperCase() + role.slice(1)}</option>
        ))}
      </select>
    </div>
  );
};

export default RoleSelector;
