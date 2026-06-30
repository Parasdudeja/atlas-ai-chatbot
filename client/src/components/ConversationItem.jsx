import { useEffect, useRef, useState } from "react";
import { formatRelativeTime } from "../utils/formatDate";

export default function ConversationItem({ conversation, isActive, onSelect, onRename, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(conversation.title);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  function handleEditSubmit() {
    onRename(conversation.id, editValue);
    setIsEditing(false);
  }

  function handleEditKeyDown(e) {
    if (e.key === "Enter") handleEditSubmit();
    if (e.key === "Escape") {
      setEditValue(conversation.title);
      setIsEditing(false);
    }
  }

  function handleDeleteClick(e) {
    e.stopPropagation();
    onDelete(conversation.id);
  }

  function handleRenameClick(e) {
    e.stopPropagation();
    setEditValue(conversation.title);
    setIsEditing(true);
  }

  return (
    <li>
      <div
        role="button"
        tabIndex={0}
        onClick={() => !isEditing && onSelect(conversation.id)}
        onKeyDown={(e) => e.key === "Enter" && !isEditing && onSelect(conversation.id)}
        aria-current={isActive ? "page" : undefined}
        className={`group relative flex w-full flex-col rounded-xl px-3 py-2.5 text-left transition-colors duration-150 cursor-pointer
          ${isActive ? "bg-ink-700 shadow-soft" : "hover:bg-ink-700/60"}`}
      >
        {isActive && (
          <span className="absolute left-0 top-1/2 h-6 w-0.5 -translate-y-1/2 rounded-r-full bg-accent" aria-hidden="true" />
        )}

        {isEditing ? (
          <input
            ref={inputRef}
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleEditKeyDown}
            onBlur={handleEditSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full rounded bg-ink-600 px-2 py-0.5 text-sm text-mist-100 outline-none ring-1 ring-accent"
            maxLength={80}
            aria-label="Rename conversation"
          />
        ) : (
          <span className="truncate text-sm font-medium text-mist-100 pr-10">
            {conversation.title}
          </span>
        )}

        <span className="mt-0.5 text-xs text-mist-500">
          {formatRelativeTime(conversation.updatedAt)}
        </span>

        {/* Action buttons visible on hover / when active */}
        {!isEditing && (
          <div
            className={`absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-0.5
              transition-opacity duration-150
              ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
          >
            <button
              type="button"
              onClick={handleRenameClick}
              className="icon-btn h-7 w-7 text-mist-400 hover:text-mist-100"
              aria-label={`Rename conversation: ${conversation.title}`}
              title="Rename"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
            </button>
            <button
              type="button"
              onClick={handleDeleteClick}
              className="icon-btn h-7 w-7 text-mist-400 hover:text-danger"
              aria-label={`Delete conversation: ${conversation.title}`}
              title="Delete"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </li>
  );
}
