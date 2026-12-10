const notifier = require('../services/notifier');

// Log successful report access after the response has been sent.
function accessLogger(req, res, next) {
  res.on('finish', () => {
    if (res.statusCode === 200) {
      notifier.sendAccessLog({
        user_id: req.user.user_id,
        report_id: parseInt(req.params.id, 10),
        timestamp: new Date().toISOString(),
        action: 'accessed'
      }).catch((err) => {
        console.error('Notification failed:', err.message);
      });
    }
  });

  // Do not make the request wait for the access log.
  next();
}

module.exports = { accessLogger };
