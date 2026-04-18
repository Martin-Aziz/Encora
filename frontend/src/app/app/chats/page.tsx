import { Lock, Shield, Zap, GitBranch, MessageCircle } from 'lucide-react';

export default function ChatsPage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center h-full px-8 text-center">
      {/* Logo mark */}
      <div className="relative mb-8">
        <div className="h-20 w-20 rounded-3xl bg-gradient-to-br from-aurora-400 to-nova-500 flex items-center justify-center shadow-glow-lg anim-float">
          <Lock size={32} className="text-white" />
        </div>
        <div className="absolute -top-2 -right-2 h-7 w-7 rounded-xl bg-gradient-to-br from-aurora-400/20 to-aurora-400/5 border border-aurora-400/20 flex items-center justify-center anim-glow-pulse">
          <Shield size={12} className="text-aurora-400" />
        </div>
      </div>

      <h2 className="text-2xl font-semibold text-white mb-2">
        Select a conversation
      </h2>
      <p className="text-slate-400 max-w-xs leading-relaxed text-sm mb-10">
        All messages are end-to-end encrypted. Only you and the recipient can read them.
      </p>

      {/* Security proof panel */}
      <div className="glass rounded-2xl p-5 max-w-sm w-full text-left space-y-3">
        <div className="flex items-center gap-2 mb-4">
          <Shield size={14} className="text-aurora-400" />
          <span className="text-xs font-semibold text-aurora-400 uppercase tracking-wider">
            Security Status
          </span>
        </div>

        {[
          { icon: Lock,       label: 'Encryption',    value: 'X3DH + Double Ratchet', ok: true },
          { icon: Zap,        label: 'Key Exchange',  value: 'Curve25519 · Active',   ok: true },
          { icon: Shield,     label: 'Forward Secrecy',value: 'Enabled per session',  ok: true },
          { icon: GitBranch,  label: 'Source Code',   value: 'Open & auditable',      ok: true },
        ].map(({ icon: Icon, label, value, ok }) => (
          <div key={label} className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="h-7 w-7 rounded-lg bg-white/[0.05] flex items-center justify-center">
                <Icon size={12} className="text-slate-400" />
              </div>
              <span className="text-sm text-slate-300">{label}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-slate-500 cipher-badge">{value}</span>
              {ok && (
                <div className="h-1.5 w-1.5 rounded-full bg-green-400 anim-glow-pulse" />
              )}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-6 text-xs text-slate-600 cipher-badge">
        encora · open source · self-hostable
      </p>
    </div>
  );
}
