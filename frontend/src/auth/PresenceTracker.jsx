
import { useEffect } from "react";
import { sendHeartbeat } from "../api";

export default function PresenceTracker({ user }) {
  useEffect(() => {
    if (!user) return;

    let active = true;

    const heartbeat = async () => {
      try {
        await sendHeartbeat();
      } catch (error) {
        if (active) {
          console.error("Eroare actualizare status online:", error);
        }
      }
    };

    heartbeat();

    const interval = setInterval(heartbeat, 30000);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [user]);

  return null;
}
