const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  createQuote,
  getAllQuotes,
  getQuoteById,
  getMyQuotes,
  updateQuote,
  sendQuote,
  downloadQuotePDF,
  updateQuoteStatus,
  deleteQuote,
  createQuotePayment,
  testPDF,
  getPDFErrorLog,
} = require('../controllers/quoteGeneratorController');

const { adminOnly } = require('../middleware/auth');

router.get('/test/pdf', protect, adminOnly, testPDF);
router.get('/debug/pdf-errors', protect, adminOnly, getPDFErrorLog);
router.post('/test/resend/:numero', protect, adminOnly, require('../controllers/quoteGeneratorController').testResendQuote);

// Apply auth middleware to all routes below
router.use(protect);

// Admin: Crear presupuesto
router.post('/', createQuote);

// Admin: Obtener todos
router.get('/admin/all', getAllQuotes);

// Cliente: Mis presupuestos
router.get('/mis-presupuestos', getMyQuotes);

// Obtener presupuesto por ID (admin o cliente dueño)
router.get('/:id', getQuoteById);

// Admin: Actualizar presupuesto
router.put('/:id', updateQuote);

// Admin: Enviar por email
router.post('/:id/enviar', sendQuote);

// Cliente: Crear pago en Mercado Pago
router.post('/:id/create-payment', createQuotePayment);

// Descargar PDF (admin o cliente dueño)
router.get('/:id/pdf', downloadQuotePDF);

// Cliente: Cambiar estado
router.put('/:id/status', updateQuoteStatus);

// Admin: Eliminar presupuesto (solo borrador)
router.delete('/:id', deleteQuote);

module.exports = router;
