// ============================================================
// CONFIG.JS - Update API_BASE_URL after deploying API Gateway
// ============================================================
const CONFIG = {
  // Replace this with your actual API Gateway Invoke URL
  // Example: https://abc123xyz.execute-api.us-east-1.amazonaws.com/prod
  API_BASE_URL: 'YOUR_API_GATEWAY_URL_HERE',

  ENDPOINTS: {
    register:  '/register',
    process:   '/process',
    calculate: '/calculate',
    users:     '/users',
    info:      '/info',
    health:    '/health'
  }
};
