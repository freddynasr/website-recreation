"use client";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  ChevronRight,
  Lock,
  MessageCircle,
  MoreVertical,
  Search,
  Send,
  Smile,
  X,
} from "lucide-react";
import React, { useEffect, useState } from "react";

const SESSION_MESSAGES_KEY = "chat-session-messages";

const ChatButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [screen, setScreen] = useState<"inbox" | "chat">("inbox");
  const [draft, setDraft] = useState("");
  const [sessionMessages, setSessionMessages] = useState<string[]>(() => {
    if (typeof window === "undefined") {
      return [];
    }

    const raw = window.sessionStorage.getItem(SESSION_MESSAGES_KEY);
    if (!raw) {
      return [];
    }

    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter(
          (item): item is string => typeof item === "string",
        );
      }
    } catch {
      window.sessionStorage.removeItem(SESSION_MESSAGES_KEY);
    }

    return [];
  });

  useEffect(() => {
    window.sessionStorage.setItem(
      SESSION_MESSAGES_KEY,
      JSON.stringify(sessionMessages),
    );
  }, [sessionMessages]);

  const toggleChat = () => {
    setIsOpen((prev) => !prev);
  };

  const startConversation = () => {
    setScreen("chat");
  };

  const sendMessage = () => {
    const cleanDraft = draft.trim();
    if (!cleanDraft) {
      return;
    }

    setSessionMessages((prev) => [...prev, cleanDraft]);
    setDraft("");
  };

  return (
    <div>
      <Button size={"icon"} className="chatToggle" onClick={toggleChat}>
        {isOpen ? <X /> : <MessageCircle fill="white" />}
      </Button>

      <div className={`chatModal ${isOpen ? "active" : ""}`}>
        {screen === "inbox" ? (
          <div className="chatInboxView">
            <div className="chatCard">
              <div className="chatBrand">T</div>
              <h2>Hello</h2>
              <p>Got a question? We would love to help you!</p>
            </div>

            <div className="chatCard">
              <h3>Your conversations</h3>
              {[1, 2].map((id) => (
                <div className="conversationItem" key={id}>
                  <div className="conversationAvatar">A</div>
                  <div className="conversationMeta">
                    <p>Thematic Team closed this conversation</p>
                    <span>
                      <Lock size={14} /> closed
                    </span>
                  </div>
                </div>
              ))}
              <button type="button" className="chatLinkBtn">
                See all conversations
              </button>
            </div>

            <div className="chatCard">
              <h3>Start another conversation</h3>
              <p className="chatAwayText">We&apos;ll be back: 18:00</p>
              <button
                type="button"
                className="startConversationBtn"
                onClick={startConversation}>
                <Send size={18} />
                New conversation
              </button>
            </div>

            <div className="chatCard">
              <h3>Find an answer</h3>
              <div className="chatSearchWrap">
                <input type="text" placeholder="Search for articles" />
                <button type="button" aria-label="Search">
                  <Search size={20} />
                </button>
              </div>

              {["Creator Help Center", "Artist Help Center", "FAQ's"].map(
                (item) => (
                  <button className="chatRowBtn" key={item} type="button">
                    <span>{item}</span>
                    <ChevronRight size={20} />
                  </button>
                ),
              )}

              <button type="button" className="chatLinkBtn">
                Explore our knowledge base
              </button>
            </div>
          </div>
        ) : (
          <div className="chatConversationView">
            <div className="conversationHeader">
              <button
                type="button"
                onClick={() => setScreen("inbox")}
                aria-label="Back to inbox"
                className="conversationBackBtn">
                <ArrowLeft size={22} />
                <span className="conversationHeaderDot" />
              </button>
              <div className="conversationTeamBadge">T</div>
              <p>Thematic Team</p>
              <button
                type="button"
                className="conversationMenuBtn"
                aria-label="Conversation menu">
                <MoreVertical size={20} />
              </button>
            </div>

            <div></div>

            <div className="conversationBody">
              {sessionMessages.map((message, index) => (
                <div className="sessionMessage" key={`${message}-${index}`}>
                  {message}
                </div>
              ))}
            </div>

            <div className="conversationInputBar">
              <Smile size={24} />
              <input
                type="text"
                placeholder="Enter your message..."
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
              />
              <button type="button" onClick={sendMessage} aria-label="Send">
                <Send size={18} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatButton;
