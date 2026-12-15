const { app, connectToDatabase } = require('../server/app');

module.exports = async function handler(req, res) {
  try {
    await connectToDatabase();
    return app(req, res);
  } catch (error) {
    // Keep internal connection/configuration details in server logs only.
    console.error('Vercel request failed:', error);
    return res.status(503).json({
      message: 'Backend is temporarily unavailable. Please try again later.',
    });
  }
};
