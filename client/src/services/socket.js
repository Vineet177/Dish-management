import io from 'socket.io-client';

/**
 * SERVICE: WebSocket Connection
 * Manages real-time connection to backend
 */

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

let socket = null;

/**
 * Initialize socket connection
 */
export const initializeSocket = () => {
  if (socket) {
    return socket;
  }

  socket = io(SOCKET_URL, {
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    reconnectionAttempts: 5,
    transports: ['websocket', 'polling']
  });

  socket.on('connect', () => {
    console.log('🔌 Connected to WebSocket server');
  });

  socket.on('disconnect', () => {
    console.log('🔌 Disconnected from WebSocket server');
  });

  socket.on('connect_error', (error) => {
    console.error('❌ WebSocket connection error:', error);
  });

  return socket;
};

/**
 * Get socket instance
 */
export const getSocket = () => {
  if (!socket) {
    return initializeSocket();
  }
  return socket;
};

/**
 * Listen to dish updated event
 */
export const onDishUpdated = (callback) => {
  const sock = getSocket();
  sock.on('dishUpdated', callback);
};

/**
 * Listen to dish created event
 */
export const onDishCreated = (callback) => {
  const sock = getSocket();
  sock.on('dishCreated', callback);
};

/**
 * Listen to dish deleted event
 */
export const onDishDeleted = (callback) => {
  const sock = getSocket();
  sock.on('dishDeleted', callback);
};

/**
 * Listen to data populated event
 */
export const onDataPopulated = (callback) => {
  const sock = getSocket();
  sock.on('dataPopulated', callback);
};

/**
 * Remove event listener
 */
export const removeListener = (eventName) => {
  if (socket) {
    socket.off(eventName);
  }
};

/**
 * Disconnect socket
 */
export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

const socketManager = {
  initializeSocket,
  getSocket,
  onDishUpdated,
  onDishCreated,
  onDishDeleted,
  onDataPopulated,
  removeListener,
  disconnectSocket
};

export default socketManager;
