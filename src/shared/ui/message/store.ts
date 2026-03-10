export type MessageType = "success" | "error" | "info" | "warning";

export interface MessageRecord {
  id: string;
  type: MessageType;
  text: string;
  duration: number;
}

type Listener = (messages: MessageRecord[]) => void;

const listeners = new Set<Listener>();
let messageQueue: MessageRecord[] = [];

function notify() {
  listeners.forEach((listener) => listener(messageQueue));
}

function pushMessage(
  type: MessageType,
  text: string,
  option?: { duration?: number }
) {
  const record: MessageRecord = {
    id: `${Date.now()}_${Math.random().toString(16).slice(2)}`,
    type,
    text,
    duration: option?.duration ?? 2000,
  };

  messageQueue = [...messageQueue, record];
  notify();

  window.setTimeout(() => {
    messageQueue = messageQueue.filter((item) => item.id !== record.id);
    notify();
  }, record.duration);
}

/**
 * 保留旧 mono-core 的全局 message 使用方式，但内部实现改成订阅式。
 */
export const message = {
  success(text: string, option?: { duration?: number }) {
    pushMessage("success", text, option);
  },
  error(text: string, option?: { duration?: number }) {
    pushMessage("error", text, option);
  },
  info(text: string, option?: { duration?: number }) {
    pushMessage("info", text, option);
  },
  warning(text: string, option?: { duration?: number }) {
    pushMessage("warning", text, option);
  },
  subscribe(listener: Listener) {
    listeners.add(listener);
    listener(messageQueue);

    return () => {
      listeners.delete(listener);
    };
  },
};

