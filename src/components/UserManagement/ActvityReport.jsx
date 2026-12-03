import React, { useEffect, useState } from "react";
import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";

const ActivityMonitor = () => {
  const [connected, setConnected] = useState(false);
  const username = localStorage.getItem("username")?.replace(/"/g, "");

  useEffect(() => {
    // Create STOMP client with SockJS
    const socketUrl = "http://172.22.9.88/ws";
    const stompClient = new Client({
      webSocketFactory: () => new SockJS(socketUrl),
      reconnectDelay: 5000, // auto-reconnect after 5 seconds
      onConnect: () => {
        console.log("✅ Connected to WebSocket server");
        setConnected(true);
      },
      onStompError: (frame) => {
        console.error("Broker reported error:", frame.headers["message"]);
        console.error("Additional details:", frame.body);
      },
      onWebSocketClose: () => {
        console.warn("WebSocket connection closed");
        setConnected(false);
      },
      debug: (str) => {
        // comment this out if you don’t want logs
        // console.log(str);
      },
    });

    // Activate connection
    stompClient.activate();

    // Cleanup on unmount
    return () => {
      stompClient.deactivate();
    };
  }, []);

  // Send heartbeat (ping) every 20 seconds
  useEffect(() => {
    if (!connected || !username) return;

    const interval = setInterval(() => {
      try {
        // Send ping to backend endpoint
        window.stompClient?.publish({
          destination: "/app/ping",
          body: username,
        });
        console.log("Ping sent for", username);
      } catch (err) {
        console.error("Error sending ping:", err);
      }
    }, 20000);

    return () => clearInterval(interval);
  }, [connected, username]);

  return (
    <div style={{ padding: "10px" }}>
      WebSocket:{" "}
      <strong style={{ color: connected ? "green" : "red" }}>
        {connected ? "Connected" : "Disconnected"}
      </strong>
    </div>
  );
};

export default ActivityMonitor;
