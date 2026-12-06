/**
 * src/routes/chat.js
 *
 * Chat API routes. Mount at /api/chat in app.js.
 *
 * Routes:
 *   POST   /api/chat                 — Main chat endpoint (public)
 *   POST   /api/chat/whatsapp-brief  — Resumen para el mensaje de WhatsApp (public)
 *   GET    /api/chat/stats           — Engine stats      (admin only)
 *   GET    /api/chat/analytics       — Analytics report  (admin only)
 *   DELETE /api/chat/cache           — Clear cache       (admin only)
 */

const express = require('express');
const router  = express.Router();

const {
  handleChat,
  handleWhatsAppBrief,
  getChatStats,
  getChatAnalytics,
  clearChatCache,
} = require('../controllers/chatController');

const { protect, adminOnly } = require('../middleware/auth');

// ── Public ────────────────────────────────────────────────────────────────────
router.post('/', handleChat);
router.post('/whatsapp-brief', handleWhatsAppBrief);

// ── Admin only ────────────────────────────────────────────────────────────────
router.get(   '/stats',     protect, adminOnly, getChatStats);
router.get(   '/analytics', protect, adminOnly, getChatAnalytics);
router.delete('/cache',     protect, adminOnly, clearChatCache);

module.exports = router;
