'use client';

import { useState, useEffect } from 'react';
import {
  PhoneOff,
  Phone,
  Mic,
  MicOff,
  Video,
  VideoOff,
  Volume2,
  VolumeX,
  Monitor,
  RotateCcw,
} from 'lucide-react';

import { useCall } from '@/lib/call-context';
import { formatCallTime } from '@/lib/mock-calls';
import { Avatar } from '@/components/ui/Avatar';
import { cn } from '@/lib/utils';

function ControlBtn({
  onClick,
  active,
  danger,
  large,
  title,
  children,
}: {
  onClick: () => void;
  active?: boolean;
  danger?: boolean;
  large?: boolean;
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={cn(
        'flex items-center justify-center rounded-full transition-all duration-200 active:scale-95',
        large ? 'h-16 w-16' : 'h-12 w-12',
        danger
          ? 'bg-rose-500 hover:bg-rose-400 text-white shadow-lg'
          : active === false
            ? 'bg-white/[0.08] hover:bg-white/[0.14] text-slate-300'
            : 'bg-white/[0.14] hover:bg-white/[0.22] text-white',
      )}
    >
      {children}
    </button>
  );
}

export function CallOverlay() {
  const { call, endCall, acceptCall, toggleMute, toggleSpeaker, toggleCamera } = useCall();
  const [blink, setBlink] = useState(false);

  // Animate ring icon for incoming
  useEffect(() => {
    if (call.status !== 'incoming') return;
    const id = setInterval(() => setBlink((v) => !v), 800);
    return () => clearInterval(id);
  }, [call.status]);

  if (call.status === 'idle' || !call.contact) return null;

  const contact = call.contact;
  const isVideo = call.type === 'video';
  const isActive = call.status === 'active';
  const isIncoming = call.status === 'incoming';
  const isOutgoing = call.status === 'outgoing';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* ── Video background (simulated with gradient) ── */}
      {isVideo && isActive && (
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 70% 80% at 50% 40%,
                rgba(8,17,29,0.95) 0%,
                rgba(5,10,18,0.98) 100%)`,
          }}
        >
          {/* Simulated remote video: moving gradient */}
          <div
            className="absolute inset-0 opacity-25"
            style={{
              background: `linear-gradient(135deg,
                rgba(0,212,161,0.3) 0%,
                rgba(99,102,241,0.2) 50%,
                rgba(0,212,161,0.1) 100%)`,
              animation: 'aurora-shift 8s ease infinite',
              backgroundSize: '400% 400%',
            }}
          />
          <div
            className="absolute inset-0 backdrop-blur-3xl"
            style={{ background: 'rgba(5,10,18,0.7)' }}
          />
        </div>
      )}

      {/* ── Dark blur overlay ── */}
      {!isVideo && (
        <div className="absolute inset-0 bg-[#050a12]/95 backdrop-blur-2xl" />
      )}

      {/* ── Self preview (video call only) ── */}
      {isVideo && isActive && (
        <div className="absolute top-5 right-5 z-10 h-32 w-24 rounded-2xl overflow-hidden shadow-float border border-white/10">
          <div
            className="h-full w-full"
            style={{
              background: `linear-gradient(135deg,
                rgba(0,212,161,0.4) 0%,
                rgba(99,102,241,0.3) 100%)`,
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <Avatar initials="ME" color="from-aurora-400 to-nova-400" size="md" />
          </div>
          {!call.cameraOn && (
            <div className="absolute inset-0 bg-[#050a12]/80 flex items-center justify-center">
              <VideoOff size={16} className="text-slate-400" />
            </div>
          )}
        </div>
      )}

      {/* ── Main card ── */}
      <div
        className={cn(
          'relative z-10 flex flex-col items-center',
          isVideo && isActive ? 'pb-8 pt-16 px-8 w-full' : 'glass-bright rounded-4xl shadow-float px-10 py-10 w-80',
        )}
      >
        {/* ── Avatar + ring ── */}
        <div className="relative mb-5">
          <div
            className={cn(
              'rounded-full',
              (isIncoming || isOutgoing) && 'anim-ring-pulse',
            )}
          >
            <Avatar
              initials={contact.initials}
              color={contact.avatarColor}
              size="xl"
            />
          </div>
          {/* Outer animated rings for ringing state */}
          {(isIncoming || isOutgoing) && (
            <>
              <div
                className="absolute inset-0 rounded-full border-2 border-aurora-400/30"
                style={{ animation: 'ring-pulse 2s ease-out infinite' }}
              />
              <div
                className="absolute -inset-3 rounded-full border border-aurora-400/15"
                style={{ animation: 'ring-pulse 2s ease-out infinite 0.5s' }}
              />
            </>
          )}
        </div>

        {/* ── Name + status ── */}
        <h2 className="text-xl font-bold text-white mb-1">{contact.name}</h2>
        <p className="text-sm text-slate-400 mb-2">
          {isIncoming && (
            <span className={cn('text-aurora-400', blink ? 'opacity-100' : 'opacity-60')}>
              Incoming {isVideo ? 'video' : 'voice'} call…
            </span>
          )}
          {isOutgoing && <span className="text-slate-400">Calling{'.'.repeat((Math.floor(Date.now() / 600) % 3) + 1)}</span>}
          {isActive && (
            <span className="text-green-400 cipher-badge">{formatCallTime(call.duration)}</span>
          )}
        </p>

        {/* ── Encryption badge ── */}
        <div className="flex items-center gap-1.5 rounded-full bg-aurora-400/8 border border-aurora-400/15 px-3 py-1 mb-8">
          <div className="h-1.5 w-1.5 rounded-full bg-aurora-400 anim-glow-pulse" />
          <span className="text-[10px] text-aurora-400/80 cipher-badge">
            E2E encrypted · {contact.encryptionAlgo}
          </span>
        </div>

        {/* ── Controls ── */}
        {isIncoming ? (
          /* Incoming: Accept + Decline */
          <div className="flex items-center gap-8">
            <div className="flex flex-col items-center gap-2">
              <ControlBtn onClick={endCall} danger large title="Decline">
                <PhoneOff size={24} />
              </ControlBtn>
              <span className="text-xs text-slate-500">Decline</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <button
                onClick={acceptCall}
                title="Accept"
                className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500 hover:bg-green-400 text-white shadow-lg active:scale-95 transition-all anim-ring-pulse"
              >
                {isVideo ? <Video size={24} /> : <Phone size={24} />}
              </button>
              <span className="text-xs text-slate-500">Accept</span>
            </div>
          </div>
        ) : (
          /* Outgoing / Active controls */
          <div className="flex flex-col items-center gap-5 w-full">
            <div className="flex items-center justify-center gap-4">
              <div className="flex flex-col items-center gap-1.5">
                <ControlBtn onClick={toggleMute} active={!call.muted} title={call.muted ? 'Unmute' : 'Mute'}>
                  {call.muted ? <MicOff size={18} /> : <Mic size={18} />}
                </ControlBtn>
                <span className="text-[10px] text-slate-600">{call.muted ? 'Unmute' : 'Mute'}</span>
              </div>

              {isVideo && (
                <div className="flex flex-col items-center gap-1.5">
                  <ControlBtn onClick={toggleCamera} active={call.cameraOn} title={call.cameraOn ? 'Camera off' : 'Camera on'}>
                    {call.cameraOn ? <Video size={18} /> : <VideoOff size={18} />}
                  </ControlBtn>
                  <span className="text-[10px] text-slate-600">Camera</span>
                </div>
              )}

              <div className="flex flex-col items-center gap-1.5">
                <ControlBtn onClick={toggleSpeaker} active={call.speakerOn} title="Speaker">
                  {call.speakerOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
                </ControlBtn>
                <span className="text-[10px] text-slate-600">Speaker</span>
              </div>

              {isActive && (
                <div className="flex flex-col items-center gap-1.5">
                  <ControlBtn onClick={() => {}} title="Screen share">
                    <Monitor size={18} />
                  </ControlBtn>
                  <span className="text-[10px] text-slate-600">Share</span>
                </div>
              )}
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <ControlBtn onClick={endCall} danger large title="End call">
                <PhoneOff size={22} />
              </ControlBtn>
              <span className="text-[10px] text-slate-500">End call</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
