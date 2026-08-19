import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './AuthContext';

const SocketContext = createContext();

export const SocketProvider = ({ children }) => {
  const { user } = useAuth();
  const [socket, setSocket] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [liveNotifications, setLiveNotifications] = useState([]);

  useEffect(() => {
    const newSocket = io(window.location.origin, {
      reconnectionAttempts: 5,
      timeout: 10000
    });

    setSocket(newSocket);

    if (user) {
      newSocket.emit('user:join', user);
    }

    newSocket.on('presence:update', (users) => {
      setOnlineUsers(users);
    });

    newSocket.on('task:moved', (data) => {
      setLiveNotifications(prev => [
        {
          id: Date.now(),
          text: `Task updated to "${data.newStatus}" by team member`,
          type: 'info',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        },
        ...prev
      ]);
    });

    return () => {
      newSocket.disconnect();
    };
  }, [user]);

  return (
    <SocketContext.Provider value={{ socket, onlineUsers, liveNotifications }}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => useContext(SocketContext);
