export const setupSocketHandlers = (io) => {
  const activeUsers = new Map();

  io.on('connection', (socket) => {
    console.log(`⚡ Socket client connected: ${socket.id}`);

    // Join User Room & Project Rooms
    socket.on('user:join', (userData) => {
      if (userData && userData.id) {
        socket.userId = userData.id;
        activeUsers.set(userData.id, {
          socketId: socket.id,
          name: userData.name,
          avatar: userData.avatar,
          status: 'online',
          joinedAt: new Date().toISOString()
        });
        io.emit('presence:update', Array.from(activeUsers.values()));
      }
    });

    socket.on('project:join', (projectId) => {
      socket.join(`project:${projectId}`);
    });

    socket.on('project:leave', (projectId) => {
      socket.leave(`project:${projectId}`);
    });

    // Real-Time Task Shift Event
    socket.on('task:move', (data) => {
      const { taskId, projectId, newStatus, updatedBy } = data;
      socket.to(`project:${projectId}`).emit('task:moved', {
        taskId,
        newStatus,
        updatedBy,
        timestamp: new Date().toISOString()
      });
      socket.broadcast.emit('task:global_update', data);
    });

    // Real-Time Comment Event
    socket.on('comment:new', (commentData) => {
      io.to(`project:${commentData.projectId}`).emit('comment:added', commentData);
    });

    // Typing Indicators
    socket.on('typing:start', ({ taskId, userName }) => {
      socket.broadcast.emit('typing:status', { taskId, userName, isTyping: true });
    });

    socket.on('typing:stop', ({ taskId }) => {
      socket.broadcast.emit('typing:status', { taskId, isTyping: false });
    });

    // Disconnect
    socket.on('disconnect', () => {
      if (socket.userId) {
        activeUsers.delete(socket.userId);
        io.emit('presence:update', Array.from(activeUsers.values()));
      }
      console.log(`🔌 Socket client disconnected: ${socket.id}`);
    });
  });
};
