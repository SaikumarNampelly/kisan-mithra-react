import { useEffect, useState } from "react";
import useAuthStore from "../../../../../store/authStore";
import AppwriteTablesDB from "@/src/Appwrite/TableDB.services";
import ChatService from "@/src/Appwrite/Chat.Services";
import appwriteClient from "@/src/Appwrite";
import toast from "react-hot-toast";

import {
  APPWRITE_DATABASE_ID,
  APPWRITE_CONVERSATIONS_TABLE_ID,
  APPWRITE_MESSAGES_TABLE_ID,
} from "@/src/Utils/Appwrite/constants";

import ChatWindow from "../../../../components/ChatWindow";
import MessageInput from "../../../../components/MessageInput";

const Chat = ({ otherUserId }) => {
  const currentUser = useAuthStore((s) => s.currentUser);

  const [conversation, setConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  /* 1. INIT CHAT (create / load) */
  useEffect(() => {
    if (!currentUser || !otherUserId) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    const tablesDB = new AppwriteTablesDB();
    const chatService = new ChatService(tablesDB);

    async function initChat() {
      try {
        setLoading(true);
        const conv = await chatService.getOrCreateConversation(
          APPWRITE_CONVERSATIONS_TABLE_ID,
          currentUser.$id,
          otherUserId
        );

        if (!conv) {
          throw new Error("Conversation not found / created");
        }

        const res = await chatService.getMessages(
          APPWRITE_MESSAGES_TABLE_ID,
          conv.$id
        );

        if (!cancelled) {
          setConversation(conv);
          setMessages(res.rows || []);
        }
      } catch (error) {
        console.error("Chat init failed:", error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    initChat();
    return () => {
      cancelled = true;
    };
  }, [currentUser, otherUserId]);

  /* 2. REALTIME SUBSCRIPTION */
  useEffect(() => {
    if (!conversation?.$id || !APPWRITE_DATABASE_ID || !APPWRITE_MESSAGES_TABLE_ID) {
      return;
    }

    const unsubscribe = appwriteClient.subscribe(
      `databases.${APPWRITE_DATABASE_ID}.tables.${APPWRITE_MESSAGES_TABLE_ID}.rows`,
      (event) => {
        const isCreate = event.events?.some((e) => e.endsWith(".create"));
        if (isCreate && event.payload?.conversationId === conversation.$id) {
          setMessages((prev) => {
            const exists = prev.some((msg) => msg.$id === event.payload.$id);
            return exists ? prev : [...prev, event.payload];
          });
        }
      }
    );

    return () => {
      if (typeof unsubscribe === "function") {
        unsubscribe();
      }
    };
  }, [conversation?.$id]);

  /* 3. SEND MESSAGE */
  const handleSend = async (text) => {
    if (!text.trim() || !conversation?.$id || !currentUser?.$id) return;

    try {
      const tablesDB = new AppwriteTablesDB();
      const chatService = new ChatService(tablesDB);

      const msg = await chatService.sendMessage(APPWRITE_MESSAGES_TABLE_ID, {
        conversationId: conversation.$id,
        senderId: currentUser.$id,
        receiverId: otherUserId,
        message: text.trim(),
      });

      setMessages((prev) => {
        const exists = prev.some((m) => m.$id === msg.$id);
        return exists ? prev : [...prev, msg];
      });
    } catch (error) {
      console.error("Send message failed:", error);
      toast.error("Failed to send message");
    }
  };

  if (!currentUser) {
    return <p className="p-4">Loading user...</p>;
  }

  if (!otherUserId) {
    return (
      <p className="p-4 text-gray-500">
        Select an appointment to start chatting.
      </p>
    );
  }

  if (loading) {
    return <p className="p-4">Loading chat...</p>;
  }

  if (!conversation) {
    return (
      <p className="p-4 text-red-500">
        Failed to load chat. Please try again.
      </p>
    );
  }

  return (
    <div className="flex flex-col h-96 sm:h-125 border rounded-lg bg-white">
      <ChatWindow messages={messages} currentUserId={currentUser.$id} />
      <MessageInput onSend={handleSend} />
    </div>
  );
};

export default Chat;
