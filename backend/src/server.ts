import http from 'http';
import mongoose from 'mongoose';
import { Server as SocketIOServer } from 'socket.io';
import { createClient } from 'redis';
import { createAdapter } from '@socket.io/redis-adapter';
import config from './config';
import app from './app';
import initSockets from './sockets';

const server = http.createServer(app);
const io = new SocketIOServer(server, {
  cors: {
    origin: config.frontendUrl,
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

const pubClient = createClient({ url: config.redisUrl });
const subClient = pubClient.duplicate();

Promise.all([pubClient.connect(), subClient.connect()])
  .then(() => {
    io.adapter(createAdapter(pubClient, subClient));
    initSockets(io);

    mongoose
      .connect(config.mongoUri)
      .then(() => {
        console.log('Connected to MongoDB');
        server.listen(config.port, () => {
          console.log(`Backend running on http://localhost:${config.port}`);
        });
      })
      .catch((error) => {
        console.error('MongoDB connection failed:', error);
        process.exit(1);
      });
  })
  .catch((error) => {
    console.error('Redis connection failed:', error);
    process.exit(1);
  });
