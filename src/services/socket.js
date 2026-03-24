let socket;

export const connectSocket = (onMessage) => {
  socket = new WebSocket("wss://alur-bus-tracking-app-production.up.railway.app/ws?type=admin");

  socket.onopen = () => console.log("Connected");

  socket.onmessage = (event) => {
    const data = JSON.parse(event.data);
    onMessage(data);
  };

  socket.onclose = () => {
    setTimeout(() => connectSocket(onMessage), 3000);
  };
};
