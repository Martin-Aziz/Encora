'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

import type { Conversation } from './mock-data';

export type CallType   = 'voice' | 'video';
export type CallStatus = 'idle' | 'outgoing' | 'incoming' | 'active';

export interface CallState {
  status:   CallStatus;
  type:     CallType;
  contact:  Conversation | null;
  duration: number;
  muted:    boolean;
  speakerOn: boolean;
  cameraOn:  boolean;
}

interface CallContextType {
  call:             CallState;
  startCall:        (contact: Conversation, type: CallType) => void;
  acceptCall:       () => void;
  endCall:          () => void;
  toggleMute:       () => void;
  toggleSpeaker:    () => void;
  toggleCamera:     () => void;
  simulateIncoming: (contact: Conversation, type: CallType) => void;
}

const initial: CallState = {
  status:    'idle',
  type:      'voice',
  contact:   null,
  duration:  0,
  muted:     false,
  speakerOn: true,
  cameraOn:  true,
};

const Ctx = createContext<CallContextType | null>(null);

export function CallProvider({ children }: { children: ReactNode }) {
  const [call, setCall] = useState<CallState>(initial);

  // Auto-increment duration when active
  useEffect(() => {
    if (call.status !== 'active') return;
    const id = setInterval(() => setCall((c) => ({ ...c, duration: c.duration + 1 })), 1000);
    return () => clearInterval(id);
  }, [call.status]);

  const startCall = useCallback((contact: Conversation, type: CallType) => {
    setCall({ ...initial, status: 'outgoing', type, contact });
    // Simulate pickup after 3 s
    setTimeout(() => {
      setCall((c) => (c.status === 'outgoing' ? { ...c, status: 'active', duration: 0 } : c));
    }, 3000);
  }, []);

  const acceptCall = useCallback(() => {
    setCall((c) => ({ ...c, status: 'active', duration: 0 }));
  }, []);

  const endCall = useCallback(() => setCall(initial), []);

  const toggleMute    = useCallback(() => setCall((c) => ({ ...c, muted:     !c.muted })),     []);
  const toggleSpeaker = useCallback(() => setCall((c) => ({ ...c, speakerOn: !c.speakerOn })), []);
  const toggleCamera  = useCallback(() => setCall((c) => ({ ...c, cameraOn:  !c.cameraOn })),  []);

  const simulateIncoming = useCallback((contact: Conversation, type: CallType) => {
    setCall({ ...initial, status: 'incoming', type, contact });
  }, []);

  return (
    <Ctx.Provider value={{ call, startCall, acceptCall, endCall, toggleMute, toggleSpeaker, toggleCamera, simulateIncoming }}>
      {children}
    </Ctx.Provider>
  );
}

export function useCall(): CallContextType {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useCall must be inside <CallProvider>');
  return ctx;
}
