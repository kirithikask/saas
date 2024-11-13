import Redis from 'ioredis';

// single shared connection — reused by BullMQ and rate limiter
export const redis = new Redis({
  host: process.env.REDIS_HOST || 'localhost',
  port: Number(process.env.REDIS_PORT) || 6379,
  maxRetriesPerRequest: null, // required by BullMQ
});

redis.on('error', (err) => console.error('Redis error:', err));
