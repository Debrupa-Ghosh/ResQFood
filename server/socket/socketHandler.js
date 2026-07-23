import { Server } from 'socket.io';

let io;

export const initSocket = (server) => {
  io = new Server(server, {
    cors: { origin: '*' }
  });

  io.on('connection', (socket) => {
    socket.on('join', (userId) => {
      socket.join(userId);
    });
    
    socket.on('disconnect', () => {
      // Cleanup
    });
  });
};

export const getSocketInstance = () => io;

export const emitToUser = (userId, event, data) => {
  if (io) io.to(userId.toString()).emit(event, data);
};
