import React, { useState } from 'react';

function EmailItem({ email }) {
  const [suggestedReply, setSuggestedReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const categoryColors = {
    Interested: 'bg-green-100 text-green-800',
    'Meeting Booked': 'bg-blue-100 text-blue-800',
    'Not Interested': 'bg-gray-100 text-gray-800',
    Spam: 'bg-red-100 text-red-800',
    'Out of Office': 'bg-yellow-100 text-yellow-800',
    Uncategorized: 'bg-gray-50 text-gray-700',
  };

  const handleSuggestReply = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/emails/${email.id}/suggest-reply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailBody: email.body }),
      });
      const data = await res.json();
      setSuggestedReply(data.reply || 'No reply generated.');
      setShowModal(true);
    } catch (error) {
      console.error('Error fetching suggested reply:', error);
      setSuggestedReply('Error generating reply.');
      setShowModal(true);
    }
    setLoading(false);
  };

  return (
    <div className="p-4 border rounded bg-white flex justify-between items-center">
      <div>
        <h2 className="font-semibold">{email.subject}</h2>
        <p className="text-sm text-gray-600">{email.from}</p>
        <p className="text-sm text-gray-500">{new Date(email.date).toLocaleString()}</p>
      </div>
      <div className="flex items-center gap-2">
        <span className={`px-2 py-1 rounded ${categoryColors[email.aiCategory] || 'bg-gray-50 text-gray-700'}`}>
          {email.aiCategory}
        </span>
        <button
          onClick={handleSuggestReply}
          disabled={loading}
          className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          {loading ? 'Generating...' : 'Suggest Reply'}
        </button>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h3 className="font-semibold text-lg mb-2">Suggested Reply</h3>
            <p className="mb-4 whitespace-pre-wrap">{suggestedReply}</p>
            <button
              onClick={() => setShowModal(false)}
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default EmailItem;
