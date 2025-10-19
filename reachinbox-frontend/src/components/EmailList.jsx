import React from 'react';
import EmailItem from './EmailItem';

function EmailList({ emails }) {
  if (!emails.length) return <p>No emails found.</p>;

  return (
    <div className="space-y-2">
      {emails.map((email) => (
        <EmailItem key={email.id} email={email} />
      ))}
    </div>
  );
}

export default EmailList;
