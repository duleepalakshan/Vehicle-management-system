//ui-service/src/lib/socket.ts

import  io from 'socket.io-client';

// Backend websocket URL
const URL = process.env.NEXT_PUBLIC_WEBSOCKET_URL || 'http://localhost:3002';

const socket = io(URL, {autoConnect: false, // not connect page load
});

export default socket;
