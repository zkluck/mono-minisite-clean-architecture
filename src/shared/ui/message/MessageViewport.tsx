import { useEffect, useState } from "react";
import { MessageRecord, message } from "@/shared/ui/message/store";

/**
 * 消息容器。
 */
export function MessageViewport() {
  const [messages, setMessages] = useState<MessageRecord[]>([]);

  useEffect(() => {
    return message.subscribe(setMessages);
  }, []);

  return (
    <div className="message-viewport">
      {messages.map((item) => (
        <div className={`message-item message-item--${item.type}`} key={item.id}>
          {item.text}
        </div>
      ))}
    </div>
  );
}

