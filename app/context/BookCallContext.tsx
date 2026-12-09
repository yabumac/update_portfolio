"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

type BookCallContextType = {
  isOpen: boolean;
  initialTopic: string;
  openBookCall: (topic?: string) => void;
  closeBookCall: () => void;
};

const BookCallContext = createContext<BookCallContextType>({
  isOpen: false,
  initialTopic: "EdTech / AI System",
  openBookCall: () => {},
  closeBookCall: () => {},
});

export function BookCallProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [initialTopic, setInitialTopic] = useState("EdTech / AI System");

  const openBookCall = useCallback((topic?: string) => {
    if (topic) setInitialTopic(topic);
    setIsOpen(true);
  }, []);

  const closeBookCall = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <BookCallContext.Provider
      value={{ isOpen, initialTopic, openBookCall, closeBookCall }}
    >
      {children}
    </BookCallContext.Provider>
  );
}

export function useBookCall() {
  return useContext(BookCallContext);
}
