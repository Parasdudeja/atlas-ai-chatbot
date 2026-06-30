import ConversationItem from "./ConversationItem";
import ThemeToggle from "./ThemeToggle";
import { useChat } from "../hooks/useChat";

export default function Sidebar({ isOpen, onClose }) {
  const {
    conversations,
    activeId,
    startNewConversation,
    selectConversation,
    deleteConversation,
    renameConversation,
  } = useChat();

  function handleSelect(id) {
    selectConversation(id);
    onClose?.();
  }

  function handleNew() {
    startNewConversation();
    onClose?.();
  }

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-20 bg-ink-950/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        id="sidebar"
        className={`fixed inset-y-0 left-0 z-30 flex w-72 flex-col border-r border-ink-border bg-ink-900
          transition-transform duration-300 ease-in-out
          lg:static lg:translate-x-0 lg:z-auto
          ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
        aria-label="Conversations"
      >
        {/* Header */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-ink-border px-4">
          <div className="flex items-center gap-2.5">
            <AtlasLogo />
            <span className="font-display text-base font-semibold text-mist-100">Atlas</span>
          </div>
          <ThemeToggle />
        </div>

        {/* New Chat */}
        <div className="px-3 pt-3">
          <button
            type="button"
            onClick={handleNew}
            className="btn-primary w-full text-sm"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path strokeLinecap="round" d="M12 5v14M5 12h14" />
            </svg>
            New conversation
          </button>
        </div>

        {/* Conversation list */}
        <nav className="scrollbar-thin flex-1 overflow-y-auto px-3 py-3" aria-label="Conversation history">
          {conversations.length === 0 ? (
            <div className="mt-8 flex flex-col items-center gap-2 text-center">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-mist-500">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <p className="text-sm text-mist-500">No conversations yet.</p>
              <p className="text-xs text-mist-500">Start one by typing a message.</p>
            </div>
          ) : (
            <ul className="space-y-0.5">
              {conversations.map((conversation) => (
                <ConversationItem
                  key={conversation.id}
                  conversation={conversation}
                  isActive={conversation.id === activeId}
                  onSelect={handleSelect}
                  onRename={renameConversation}
                  onDelete={deleteConversation}
                />
              ))}
            </ul>
          )}
        </nav>

        {/* Footer */}
        <div className="border-t border-ink-border px-4 py-3">
          <p className="text-xs text-mist-500">
            Powered by{" "}
            <span className="font-medium text-mist-400">Gemini</span>
          </p>
        </div>
      </aside>
    </>
  );
}

function AtlasLogo() {
  return (
    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent shadow-glow">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0B0E14" strokeWidth="2.5">
        <circle cx="12" cy="12" r="4" />
        <path strokeLinecap="round" d="M12 2v4M12 18v4M2 12h4M18 12h4" />
      </svg>
    </div>
  );
}
