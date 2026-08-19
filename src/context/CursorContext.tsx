import React, { createContext, useContext, useState, useCallback } from 'react';
import type { CursorMode, CursorContextState } from '../types';

const CursorContext = createContext<CursorContextState | null>(null);

export const CursorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<CursorMode>('default');
  const [text, setText] = useState<string | undefined>(undefined);

  const setCursorMode = useCallback((newMode: CursorMode, newText?: string) => {
    setMode(newMode);
    setText(newText);
  }, []);

  const resetCursor = useCallback(() => {
    setMode('default');
    setText(undefined);
  }, []);

  return (
    <CursorContext.Provider value={{ mode, text, setCursorMode, resetCursor }}>
      {children}
    </CursorContext.Provider>
  );
};

export const useCursor = (): CursorContextState => {
  const context = useContext(CursorContext);
  if (!context) {
    throw new Error('useCursor must be used within a CursorProvider');
  }
  return context;
};
