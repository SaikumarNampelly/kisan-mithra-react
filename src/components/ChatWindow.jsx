import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";

const ChatWindow = ({ messages = [], currentUserId }) => {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-2">
      {messages.length === 0 ? (
        <p className="text-center text-sm text-gray-400 mt-8">
          No messages yet. Start the conversation!
        </p>
      ) : (
        messages.map((msg) => (
          <MessageBubble
            key={msg.$id}
            message={msg}
            isOwn={msg.senderId === currentUserId}
          />
        ))
      )}
      <div ref={bottomRef} />
    </div>
  );
};

export default ChatWindow;
