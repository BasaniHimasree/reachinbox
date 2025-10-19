import React, { useState, useEffect } from 'react';
import EmailList from '../components/EmailList';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';

function Dashboard() {
  const [emails, setEmails] = useState([]);
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState({ account: '', folder: '' });

  const fetchEmails = async () => {
  let url = `http://localhost:5000/api/emails/search?q=${query}&account=${filters.account}&folder=${filters.folder}`;
  const res = await fetch(url);
  const data = await res.json();
  setEmails(data);
};

  useEffect(() => {
    fetchEmails();
  }, [query, filters]);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">ReachInbox Dashboard</h1>
      <SearchBar query={query} setQuery={setQuery} />
      <Filters filters={filters} setFilters={setFilters} />
      <EmailList emails={emails} />
    </div>
  );
}

export default Dashboard;
