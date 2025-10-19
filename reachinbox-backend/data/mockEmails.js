const emails = [
  {
    id: '1',
    accountId: 'user1@example.com',
    folder: 'INBOX',
    subject: 'Meeting Request',
    body: 'Hello, please schedule a meeting.',
    from: 'alice@example.com',
    to: ['user1@example.com'],
    date: new Date(),
    aiCategory: 'Interested',
  },
  {
    id: '2',
    accountId: 'user2@example.com',
    folder: 'INBOX',
    subject: 'Spam Offer',
    body: 'Buy our product now!',
    from: 'spam@example.com',
    to: ['user2@example.com'],
    date: new Date(),
    aiCategory: 'Spam',
  },
];

module.exports = emails;
