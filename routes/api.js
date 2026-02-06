/**
 * API Routes
 * Defines all API endpoints for the backend
 */

const express = require('express');
const router = express.Router();
const openrouterService = require('../services/openrouter');

/**
 * POST /api/fix-error
 * Accepts error and code context, returns AI-generated fix
 * Body: { error: string, codeContext: string }
 */
router.get('/', (req, res) => {
  res.json({
    message: 'Welcome to AI Code Fixer API',
    version: '1.0.0',
    endpoints: [
      'POST /api/fix-error - Fix code errors with AI',
      'GET /api/health - Health check',
      'GET /api/models - List available AI models',
      'GET /api/debug-routes - Show all routes',
      'GET /api/test - Test endpoint'
    ],
    documentation: 'Use /api prefix for all endpoints'
  });
});
router.post('/fix-error', async (req, res) => {
  try {
    console.log('📝 /api/fix-error endpoint called');
    
    const { error, codeContext } = req.body;

    if (!error || !codeContext) {
      console.log('❌ Missing required fields');
      return res.status(400).json({
        error: 'Missing required fields',
        details: 'Both "error" and "codeContext" are required',
        received: {
          error: !!error,
          codeContext: !!codeContext
        }
      });
    }

    console.log(`🔧 Processing fix request for error: ${error.substring(0, 100)}...`);

    const result = await openrouterService.fixError(error, codeContext);
    
    console.log('✅ Fix completed successfully');
    res.json({
      success: true,
      data: result,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('❌ Fix error endpoint error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Failed to process error fix request',
      message: error.message,
      details: error.response?.data || 'No additional details'
    });
  }
});

/**
 * GET /api/health
 * Health check endpoint
 */
router.get('/health', (req, res) => {
  
  console.log('🩺 Health check requested');
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'openrouter-backend',
    version: '1.0.0'
  });
});

/**
 * GET /api/models
 * Get available OpenRouter models
 */
router.get('/models', async (req, res) => {
  try {
    console.log('📋 Models endpoint called');
    const models = await openrouterService.getModels();
    res.json({
      success: true,
      data: models,
      count: models?.data?.length || 0
    });
  } catch (error) {
    console.error('❌ Models endpoint error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch models',
      message: error.message
    });
  }
});

/**
 * GET /api/debug-routes
 * Debug endpoint to see all registered routes
 */
router.get('/debug-route', (req, res) => {
  console.log('🐛 Debug routes requested');
  const routes = [];
  
  router.stack.forEach((middleware) => {
    if (middleware.route) {
      routes.push({
        path: middleware.route.path,
        method: Object.keys(middleware.route.methods)[0].toUpperCase()
      });
    }
  });
  
  res.json({
    success: true,
    routes: routes,
    message: 'Registered API routes',
    basePath: '/api',
    endpoints: routes.map(r => `${r.method} /api${r.path}`)
  });
});

/**
 * GET /api/test
 * Simple test endpoint
 */
router.get('/test', (req, res) => {
  console.log('🧪 Test endpoint called');
  res.json({
    success: true,
    message: 'API is working correctly!',
    timestamp: new Date().toISOString(),
    instructions: {
      fixError: 'POST /api/fix-error with {error: string, codeContext: string}',
      health: 'GET /api/health',
      models: 'GET /api/models'
    }
  });
});

module.exports = router;