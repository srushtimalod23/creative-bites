import { EventEmitter } from "node:events";

const adminEventBus = new EventEmitter();
adminEventBus.setMaxListeners(100);

export const emitAdminEvent = (eventName, payload) => {
  adminEventBus.emit("admin_event", {
    type: eventName,
    payload,
    timestamp: new Date().toISOString(),
  });
};

export const subscribeAdminEvents = (listener) => {
  adminEventBus.on("admin_event", listener);
  return () => {
    adminEventBus.off("admin_event", listener);
  };
};
