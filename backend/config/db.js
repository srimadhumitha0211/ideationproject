const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI || typeof process.env.MONGO_URI !== 'string') {
      console.error('❌ MONGO_URI is not set. Please define MONGO_URI in your .env');
      process.exit(1);
    }

    const mongoUri = process.env.MONGO_URI;

    // Derive sensible defaults for TLS depending on URI
    const isLocal = mongoUri.includes('localhost') || mongoUri.includes('127.0.0.1');
    const isSrv = mongoUri.startsWith('mongodb+srv://');

    // Env overrides
    const envTls = process.env.MONGO_TLS;
    const envTlsAllowInvalid = process.env.MONGO_TLS_ALLOW_INVALID;
    const appName = process.env.MONGO_APP_NAME || 'collab-ai-platform';

    const connectionOptions = {
      appName,
    };

    // If SRV (Atlas) default to TLS unless explicitly disabled
    if (isSrv) {
      if (envTls === 'false') {
        connectionOptions.tls = false;
      } else {
        connectionOptions.tls = true;
      }
    }

    // If local mongodb://, default to no TLS unless explicitly enabled
    if (!isSrv) {
      if (envTls === 'true') {
        connectionOptions.tls = true;
      } else if (envTls === 'false' || isLocal) {
        connectionOptions.tls = false;
      }
    }

    if (envTlsAllowInvalid === 'true') {
      connectionOptions.tlsAllowInvalidCertificates = true;
      connectionOptions.tlsAllowInvalidHostnames = true;
    }

    await mongoose.connect(mongoUri, connectionOptions);
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    // Common hints
    if (error.message && error.message.includes('ECONNREFUSED')) {
      console.error('ℹ️ Hint: Is MongoDB running locally? Try starting the MongoDB service.');
    }
    if (error.message && error.message.includes('Authentication failed')) {
      console.error('ℹ️ Hint: Check your username/password in MONGO_URI.');
    }
    if (error.message && error.message.includes('ENOTFOUND')) {
      console.error('ℹ️ Hint: Host in MONGO_URI cannot be resolved. Check your network/DNS.');
    }
    if (String(error.message || '').toLowerCase().includes('tls')) {
      console.error('ℹ️ Hint: TLS/SSL issue detected. If using local Mongo, set MONGO_TLS=false. If using Atlas, keep TLS enabled and ensure your IP is whitelisted. You can also set MONGO_TLS_ALLOW_INVALID=true temporarily to test.');
    }
    process.exit(1);
  }
};

module.exports = connectDB;
