const express = require('express');
const router = express.Router();
const emails = require('../data/mockEmails');

// GET all emails (with optional search & filters)
router.get('/search', (req, res) => {
  const { q, account, folder } = req.query;
  let result = emails;

  if (q) {
    const term = q.toLowerCase();
    result = result.filter(e => e.subject.toLowerCase().includes(term) || e.body.toLowerCase().includes(term));
  }
  if (account) result = result.filter(e => e.accountId === account);
  if (folder) result = result.filter(e => e.folder === folder);

  res.json(result);
});

// POST suggested reply (RAG mock)
router.post('/:id/suggest-reply', (req, res) => {
  const { id } = req.params;
  const { emailBody } = req.body;
  const email = emails.find(e => e.id === id);

  if (!email) return res.status(404).json({ error: 'Email not found' });

  // Mock AI reply
  const reply = `Hello ${email.from},\n\nThank you for your email regarding "${email.subject}". We will get back to you shortly.\n\nBest regards,\nReachInbox Team`;

  res.json({ reply });
});

module.exports = router;
