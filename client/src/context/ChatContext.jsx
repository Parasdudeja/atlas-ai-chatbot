import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { generateId } from "../utils/generateId";
import { sendChatMessage, ApiRequestError } from "../services/api";

const ChatContext = createContext(undefined);

function createConversation() {
  const id = generateId();
  return {
    id,
    title: "New conversation",
    createdAt: Date.now(),
    updatedAt: Date.now(),
    messages: [],
  };
}

export function ChatProvider({ children }) {
  const [conversations, setConversations] = useLocalStorage("atlas-conversations", []);
  const [activeId, setActiveId] = useLocalStorage("atlas-active-conversation", null);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState(null);

  const activeConversation = useMemo(
    () => conversations.find((c) => c.id === activeId) ?? null,
    [conversations, activeId]
  );

  const startNewConversation = useCallback(() => {
    const conversation = createConversation();
    setConversations((prev) => [conversation, ...prev]);
    setActiveId(conversation.id);
    setError(null);
    return conversation.id;
  }, [setConversations, setActiveId]);

  const selectConversation = useCallback(
    (id) => {
      setActiveId(id);
      setError(null);
    },
    [setActiveId]
  );

  const deleteConversation = useCallback(
    (id) => {
      setConversations((prev) => prev.filter((c) => c.id !== id));
      setActiveId((prevActive) => (prevActive === id ? null : prevActive));
    },
    [setConversations, setActiveId]
  );

  const renameConversation = useCallback(
    (id, title) => {
      const trimmed = title.trim();
      if (!trimmed) return;
      setConversations((prev) =>
        prev.map((c) => (c.id === id ? { ...c, title: trimmed, updatedAt: Date.now() } : c))
      );
    },
    [setConversations]
  );

  const sendMessage = useCallback(
    async (text) => {
      const trimmed = text.trim();
      if (!trimmed || isSending) return;

      setError(null);

      let conversationId = activeId;
      let workingConversation = conversations.find((c) => c.id === conversationId);

      if (!workingConversation) {
        workingConversation = createConversation();
        conversationId = workingConversation.id;
        setConversations((prev) => [workingConversation, ...prev]);
        setActiveId(conversationId);
      }

      const userMessage = {
        id: generateId(),
        role: "user",
        content: trimmed,
        timestamp: Date.now(),
      };

      const isFirstMessage = workingConversation.messages.length === 0;
      const historyForApi = workingConversation.messages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      setConversations((prev) =>
        prev.map((c) =>
          c.id === conversationId
            ? {
                ...c,
                title: isFirstMessage ? trimmed.slice(0, 48) : c.title,
                messages: [...c.messages, userMessage],
                updatedAt: Date.now(),
              }
            : c
        )
      );

      setIsSending(true);

      try {
        const reply = await sendChatMessage(trimmed, historyForApi);

        const assistantMessage = {
          id: generateId(),
          role: "assistant",
          content: reply,
          timestamp: Date.now(),
        };

        setConversations((prev) =>
          prev.map((c) =>
            c.id === conversationId
              ? { ...c, messages: [...c.messages, assistantMessage], updatedAt: Date.now() }
              : c
          )
        );
      } catch (err) {
        const message =
          err instanceof ApiRequestError
            ? err.message
            : "Something went wrong while sending your message.";
        setError(message);
      } finally {
        setIsSending(false);
      }
    },
    [activeId, conversations, isSending, setConversations, setActiveId]
  );

  const clearError = useCallback(() => setError(null), []);

  const value = useMemo(
    () => ({
      conversations,
      activeConversation,
      activeId,
      isSending,
      error,
      startNewConversation,
      selectConversation,
      deleteConversation,
      renameConversation,
      sendMessage,
      clearError,
    }),
    [
      conversations,
      activeConversation,
      activeId,
      isSending,
      error,
      startNewConversation,
      selectConversation,
      deleteConversation,
      renameConversation,
      sendMessage,
      clearError,
    ]
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChatContext() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("useChatContext must be used within a ChatProvider");
  }
  return context;
}
