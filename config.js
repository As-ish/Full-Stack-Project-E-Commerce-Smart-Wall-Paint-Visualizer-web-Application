// Environment-aware API configuration for PaintViz
(function () {
  var hostname = window.location.hostname;
  var isLocal =
    window.location.protocol === 'file:' ||
    hostname === '' ||
    hostname === 'localhost' ||
    hostname === '127.0.0.1';

  // TODO: Replace this with your deployed Render backend URL (with or without /api)
  var PRODUCTION_API_URL = 'https://YOUR-RENDER-BACKEND.onrender.com/api';

  var rawBase = isLocal
    ? 'http://localhost:5000/api'
    : (window.API_BASE_URL || PRODUCTION_API_URL);

  rawBase = rawBase.replace(/\/+$/, '');
  if (!/\/api$/i.test(rawBase)) {
    rawBase += '/api';
  }

  window.APP_CONFIG = {
    API_BASE_URL: rawBase,
    IS_LOCAL: isLocal
  };
})();
