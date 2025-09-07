const express = require('express');
const { User, Store, Rating } = require('../models'); // adjust path to your models

const router = express.Router();

// ================= DASHBOARD STATS =================
router.get('/stats', async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();

    res.json({ totalUsers, totalStores, totalRatings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ================= LIST USERS =================
router.get('/users', async (req, res) => {
  try {
    const { name, email, role, sortBy = 'id', order = 'asc', limit = 50, offset = 0 } = req.query;

    const where = {};
    if (name) where.name = name;
    if (email) where.email = email;
    if (role) where.role = role;

    const users = await User.findAll({
      where,
      order: [[sortBy, order]],
      limit: parseInt(limit) || 50,
      offset: parseInt(offset) || 0
    });

    res.json({ users });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ================= CREATE USER (ADMIN) =================
router.post('/users', async (req, res) => {
  try {
    const { name, email, address, password, role } = req.body;
    if (!name || !email || !password || !role) {
      return res.status(400).json({ error: 'Missing fields' });
    }

    const user = User.build({ name, email, address, role });
    await user.setPassword(password);
    await user.save();

    res.json({
      ok: true,
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ================= LIST STORES =================
router.get('/stores', async (req, res) => {
  try {
    const { name, address, sortBy = 'id', order = 'asc', limit = 50, offset = 0 } = req.query;

    const where = {};
    if (name) where.name = name;
    if (address) where.address = address;

    const stores = await Store.findAll({
      where,
      order: [[sortBy, order]],
      limit: parseInt(limit) || 50,
      offset: parseInt(offset) || 0,
      include: [{ model: Rating, attributes: [] }]
    });

    res.json({ stores });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ================= CREATE STORE =================
router.post('/stores', async (req, res) => {
  try {
    const { name, email, address, owner_user_id } = req.body;
    if (!name || !email || !address || !owner_user_id) {
      return res.status(400).json({ error: 'Missing fields' });
    }

    const store = await Store.create({ name, email, address, owner_user_id });
    res.json({ ok: true, store });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
