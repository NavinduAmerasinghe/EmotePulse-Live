import { WebSocketServer } from "ws";

export function startWebSocketServer(port) {
  const wss = new WebSocketServer({ port });
  console.log(`[server-a] WebSocket server listening on :${port}`);

  function broadcast(obj) {
    const payload = JSON.stringify(obj);
    for (const client of wss.clients) {
      if (client.readyState === 1) client.send(payload);
    }
  }

  wss.on("connection", (ws) => {
    console.log(`[server-a] client connected (total=${wss.clients.size})`);
    ws.send(
      JSON.stringify({
        type: "welcome",
        message: "Connected to emote analytics stream",
        timestamp: new Date().toISOString(),
      }),
    );

    ws.on("close", () =>
      console.log(`[server-a] client disconnected (total=${wss.clients.size})`),
    );
    ws.on("error", (err) => console.error("[server-a] ws error:", err.message));
  });

  setInterval(() => {
    broadcast({ type: "ping", timestamp: new Date().toISOString(), clients: wss.clients.size });
  }, 15000);

  return { broadcast };
}
