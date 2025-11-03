const express = require('express');
const authenticateToken = require('../middleware/authMiddleware');
const Donation = require('../models/Donation');

const router = express.Router();

router.use(authenticateToken);

router.get('/', async (_, res) => {
  const donations = await Donation.find().sort({ date: -1 });
  res.json(donations);
});

router.post('/donate', async (req, res) => {
  const { name, amount } = req.body;
  if (!name || !amount) return res.status(400).json({ error: 'All fields required' });
  const donation = new Donation({ name, amount });
  await donation.save();
  res.json(donation);
});

router.delete('/:id', async (req, res) => {
  await Donation.findByIdAndDelete(req.params.id);
  res.json({ message: 'Donation deleted' });
});

module.exports = router;
