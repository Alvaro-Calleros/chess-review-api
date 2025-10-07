import express from 'express';
import { getDifficultyLevels } from '../engines/difficultyLevels.js';

const router = express.Router();

// GET /api/engine/difficulties - Return available difficulty levels
router.get('/difficulties', (req, res) => {
  try {
    const difficulties = getDifficultyLevels();
    res.json({
      success: true,
      data: difficulties
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to retrieve difficulty levels',
        code: 'DIFFICULTIES_ERROR'
      }
    });
  }
});

// TODO: Phase 2+ - POST /analyze - Analyze position
router.post('/analyze', (req, res) => {
  res.status(501).json({
    success: false,
    error: {
      message: 'Position analysis not implemented in Phase 1',
      code: 'NOT_IMPLEMENTED'
    }
  });
});

// TODO: Phase 2+ - POST /hint - Get move suggestion
router.post('/hint', (req, res) => {
  res.status(501).json({
    success: false,
    error: {
      message: 'Move hints not implemented in Phase 1',
      code: 'NOT_IMPLEMENTED'
    }
  });
});

export default router;
