import { Router } from 'express';
import {
  getTemplates,
  getTemplate,
  createTemplate,
  updateTemplate,
  deleteTemplate,
  generateTransaction,
  generateFutureTransactions,
  processAllTemplates,
} from '../controllers/recurringController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

// Todas as rotas requerem autenticação
router.use(authMiddleware);

router.get('/', getTemplates);
router.get('/:id', getTemplate);
router.post('/', createTemplate);
router.put('/:id', updateTemplate);
router.delete('/:id', deleteTemplate);
router.post('/:id/generate', generateTransaction);
router.post('/:id/generate-future', generateFutureTransactions);
router.post('/process-all', processAllTemplates);

export default router;
