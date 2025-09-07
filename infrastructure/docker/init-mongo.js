// Initialize MongoDB databases
db = db.getSiblingDB('mediaid');

// Create collections with initial data
db.createCollection('users');
db.createCollection('sessions');
db.createCollection('otps');

// Create indexes for better performance
db.users.createIndex({ "phone": 1 }, { "unique": true });
db.users.createIndex({ "email": 1 }, { "unique": true, "sparse": true });
db.users.createIndex({ "role": 1, "status": 1 });

db.sessions.createIndex({ "userId": 1 });
db.sessions.createIndex({ "expiresAt": 1 }, { "expireAfterSeconds": 0 });

db.otps.createIndex({ "phone": 1 });
db.otps.createIndex({ "expiresAt": 1 }, { "expireAfterSeconds": 0 });

print('MongoDB initialized for MediAid platform');
