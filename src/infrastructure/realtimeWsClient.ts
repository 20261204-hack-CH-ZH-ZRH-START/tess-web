import { getPublicEnv } from "@/config/env";

export type WsConnectionState = "connecting" | "live_ws" | "local_duplex";

export interface RealtimeWsHandle {
  readonly sendSteerOrPrompt: (payload: {
    readonly type: "session.prompt" | "session.steer";
    readonly prompt: string;
    readonly canton: string;
    readonly locale: string;
  }) => boolean;
  readonly close: () => void;
}

export function connectRealtimeGateway(callbacks: {
  readonly onStatusChange: (state: WsConnectionState) => void;
  readonly onServerEvent?: (event: Record<string, unknown>) => void;
}): RealtimeWsHandle {
  const { wsUrl } = getPublicEnv();
  if (typeof window === "undefined" || !wsUrl) {
    callbacks.onStatusChange("local_duplex");
    return {
      sendSteerOrPrompt: () => false,
      close: () => undefined,
    };
  }

  let socket: WebSocket | null = null;
  let closedByCaller = false;

  try {
    callbacks.onStatusChange("connecting");
    socket = new WebSocket(wsUrl);
    socket.addEventListener("open", () => {
      if (!closedByCaller) {
        callbacks.onStatusChange("live_ws");
      }
    });
    socket.addEventListener("message", (ev) => {
      if (typeof ev.data === "string" && callbacks.onServerEvent) {
        try {
          const parsed = JSON.parse(ev.data) as Record<string, unknown>;
          callbacks.onServerEvent(parsed);
        } catch {
          // Ignore malformed non-JSON heartbeat frames
        }
      }
    });
    socket.addEventListener("error", () => {
      if (!closedByCaller) {
        callbacks.onStatusChange("local_duplex");
      }
    });
    socket.addEventListener("close", () => {
      if (!closedByCaller) {
        callbacks.onStatusChange("local_duplex");
      }
    });
  } catch {
    callbacks.onStatusChange("local_duplex");
  }

  return {
    sendSteerOrPrompt: (payload) => {
      if (socket && socket.readyState === WebSocket.OPEN) {
        socket.send(JSON.stringify(payload));
        return true;
      }
      return false;
    },
    close: () => {
      closedByCaller = true;
      if (socket && socket.readyState <= WebSocket.OPEN) {
        socket.close();
      }
    },
  };
}
