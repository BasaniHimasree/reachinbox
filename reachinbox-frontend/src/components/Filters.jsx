import React from 'react';

function Filters({ filters, setFilters }) {
  return (
    <div className="flex gap-4 mb-4">
      <select
        value={filters.account}
        onChange={(e) => setFilters({ ...filters, account: e.target.value })}
        className="p-2 border rounded"
      >
        <option value="">All Accounts</option>
        <option value="user1@example.com">user1@example.com</option>
        <option value="user2@example.com">user2@example.com</option>
      </select>

      <select
        value={filters.folder}
        onChange={(e) => setFilters({ ...filters, folder: e.target.value })}
        className="p-2 border rounded"
      >
        <option value="">All Folders</option>
        <option value="INBOX">INBOX</option>
        <option value="Sent">Sent</option>
      </select>
    </div>
  );
}

export default Filters;
