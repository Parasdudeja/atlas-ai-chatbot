import { useEffect } from "react";
import { useChat } from "../hooks/useChat";
import ChatWindow from "../components/ChatWindow";
import InputBox from "../components/InputBox";

export default function ChatPage() {
  const {
    activeConversation,
    isSending,
    error,
    sendMessage,
    clearError,
    startNewConversation,
    conversations,
  } = useChat();

  // Auto-create a conversation when the user first lands on /chat with no history.
  useEffect(() => {
    if (conversations.length === 0) {
      startNewConversation();
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <ChatWindow
        conversation={activeConversation}
        isSending={isSending}
        error={error}
        onClearError={clearError}
      />

      <div className="shrink-0 border-t border-ink-border bg-ink-900/80 px-4 py-4 backdrop-blur-md">
        <div className="mx-auto w-full max-w-2xl">
          <InputBox onSend={sendMessage} disabled={isSending} />
          <p className="mt-2 text-center text-[11px] text-mist-500">
            Atlas can make mistakes. Verify important information.
          </p>
        </div>
      </div>
    </div>
  );
}
