import React from 'react';
import { 
  Network, 
  Video, 
  Users, 
  Wrench, 
  Package, 
  Activity, 
  ShieldCheck,
  Gamepad2,
  Sparkles,
  Star,
  Lock,
  Zap,
  Rocket
} from 'lucide-react';

interface SolutionMockupProps {
  type: 'network' | 'cctv' | 'visitor' | 'engineering' | 'inventory' | 'game' | 'vpn' | 'arcade';
}

export const SolutionMockup: React.FC<SolutionMockupProps> = ({ type }) => {
  switch (type) {
    case 'network':
      return (
        <div className="w-full bg-[#071322] border border-brand-cyan/30 rounded-xl overflow-hidden shadow-2xl font-mono text-xs">
          {/* Header Bar */}
          <div className="bg-navy-900 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              <span className="text-slate-400 font-sans font-semibold text-[11px] ml-2 flex items-center gap-1.5">
                <Network className="w-3.5 h-3.5 text-brand-cyan" />
                YNS Sentinel — Topology Interface
              </span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-emerald-400 font-sans bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/60">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              Topology Preview
            </div>
          </div>

          {/* Topology Canvas Display */}
          <div className="p-4 relative min-h-[220px] bg-gradient-to-b from-[#071526] to-[#040C16] flex flex-col justify-between">
            <svg className="w-full h-32 my-auto" viewBox="0 0 400 130" fill="none">
              <line x1="200" y1="20" x2="100" y2="70" stroke="#1E6BFF" strokeWidth="1.5" strokeDasharray="3 3" />
              <line x1="200" y1="20" x2="200" y2="70" stroke="#00C2FF" strokeWidth="2" />
              <line x1="200" y1="20" x2="300" y2="70" stroke="#1E6BFF" strokeWidth="1.5" strokeDasharray="3 3" />
              <line x1="100" y1="70" x2="60" y2="115" stroke="#00E6D2" strokeWidth="1" />
              <line x1="100" y1="70" x2="140" y2="115" stroke="#00E6D2" strokeWidth="1" />
              <line x1="200" y1="70" x2="200" y2="115" stroke="#00C2FF" strokeWidth="1.5" />
              <line x1="300" y1="70" x2="260" y2="115" stroke="#00E6D2" strokeWidth="1" />
              <line x1="300" y1="70" x2="340" y2="115" stroke="#00E6D2" strokeWidth="1" />

              <g transform="translate(200, 20)">
                <circle cx="0" cy="0" r="14" fill="#0F294C" stroke="#00C2FF" strokeWidth="2" />
                <circle cx="0" cy="0" r="5" fill="#00E6D2" />
                <text x="0" y="24" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="Inter">GW-01</text>
              </g>

              <g transform="translate(100, 70)">
                <rect x="-12" y="-9" width="24" height="18" rx="3" fill="#0F294C" stroke="#1E6BFF" strokeWidth="1.5" />
                <text x="0" y="18" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="Inter">DSW-East</text>
              </g>
              <g transform="translate(200, 70)">
                <rect x="-12" y="-9" width="24" height="18" rx="3" fill="#0F294C" stroke="#00C2FF" strokeWidth="1.8" />
                <text x="0" y="18" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="Inter">DSW-Core</text>
              </g>
              <g transform="translate(300, 70)">
                <rect x="-12" y="-9" width="24" height="18" rx="3" fill="#0F294C" stroke="#1E6BFF" strokeWidth="1.5" />
                <text x="0" y="18" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="Inter">DSW-West</text>
              </g>

              <circle cx="60" cy="115" r="4" fill="#00E6D2" />
              <circle cx="140" cy="115" r="4" fill="#00E6D2" />
              <circle cx="200" cy="115" r="5" fill="#00C2FF" />
              <circle cx="260" cy="115" r="4" fill="#00E6D2" />
              <circle cx="340" cy="115" r="4" fill="#00E6D2" />
            </svg>

            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800/80 text-[11px] font-sans">
              <div className="bg-navy-900/90 p-2 rounded border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Architecture</span>
                <span className="text-brand-cyan font-mono font-bold">Hierarchical</span>
              </div>
              <div className="bg-navy-900/90 p-2 rounded border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Mapping</span>
                <span className="text-emerald-400 font-mono font-bold">Interactive</span>
              </div>
              <div className="bg-navy-900/90 p-2 rounded border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Status Checks</span>
                <span className="text-brand-teal font-mono font-bold">Enabled</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'cctv':
      return (
        <div className="w-full bg-[#071322] border border-brand-blue/40 rounded-xl overflow-hidden shadow-2xl font-mono text-xs">
          <div className="bg-navy-900 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Video className="w-4 h-4 text-rose-400" />
              <span className="text-slate-200 font-sans font-semibold text-[11px]">
                Centralized Surveillance Matrix — Multi-Stream UI
              </span>
            </div>
            <span className="flex items-center gap-1 text-[10px] text-brand-cyan bg-blue-950/60 px-2 py-0.5 rounded border border-blue-800/60">
              Concept UI
            </span>
          </div>

          <div className="p-3 grid grid-cols-2 gap-2 bg-[#040C16]">
            {['Channel 01 — Front Gate', 'Channel 02 — Main Hall', 'Channel 03 — Perimeter', 'Channel 04 — Service Area'].map((cam, idx) => (
              <div key={idx} className="relative aspect-video bg-navy-950 rounded-lg border border-slate-800 overflow-hidden flex flex-col justify-between p-2">
                <div className="flex items-center justify-between text-[9px] text-slate-400 font-mono">
                  <span>{cam}</span>
                  <span className="text-emerald-400">Stream Ready</span>
                </div>
                <div className="flex justify-center items-center my-auto opacity-30">
                  <Activity className="w-8 h-8 text-brand-cyan animate-pulse" />
                </div>
                <div className="flex items-center justify-between text-[9px] text-slate-500 font-mono">
                  <span>Heartbeat: Active</span>
                  <span className="text-slate-400">Layout Grid</span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-navy-900 px-4 py-2 border-t border-slate-800 flex items-center justify-between text-[11px] font-sans">
            <span className="text-slate-400">Storage Architecture: <strong className="text-slate-200">Tiered Archive Plan</strong></span>
            <span className="text-brand-cyan flex items-center gap-1 font-mono">Channel Sync Matrix</span>
          </div>
        </div>
      );

    case 'visitor':
      return (
        <div className="w-full bg-[#071322] border border-brand-teal/40 rounded-xl overflow-hidden shadow-2xl font-sans text-xs">
          <div className="bg-navy-900 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-brand-teal" />
              <span className="text-slate-200 font-semibold text-[11px]">
                Visitor & Entry Interface — Reception Console
              </span>
            </div>
            <span className="text-[10px] text-brand-teal bg-teal-950/60 px-2 py-0.5 rounded border border-teal-800/60 font-mono">
              Prototype UI
            </span>
          </div>

          <div className="p-4 bg-[#040C16] space-y-3">
            <div className="bg-navy-900/90 p-3 rounded-lg border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-teal-500/20 border border-brand-teal/40 flex items-center justify-center text-brand-teal font-bold font-mono">
                  QR
                </div>
                <div>
                  <div className="font-semibold text-white text-xs">Digital Check-In Interface</div>
                  <div className="text-[11px] text-slate-400">Host Routing • Pass Generation</div>
                </div>
              </div>
              <span className="px-2 py-1 rounded bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-[10px] font-semibold">
                Entry Pass Preview
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="bg-navy-950 p-2.5 rounded border border-slate-800/90 flex items-center justify-between">
                <span className="text-slate-400">Agreement Step</span>
                <span className="text-brand-teal font-medium flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Digital Signing
                </span>
              </div>
              <div className="bg-navy-950 p-2.5 rounded border border-slate-800/90 flex items-center justify-between">
                <span className="text-slate-400">Manifest View</span>
                <span className="text-white font-mono font-bold">On-Premises Roster</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'engineering':
      return (
        <div className="w-full bg-[#071322] border border-blue-400/40 rounded-xl overflow-hidden shadow-2xl font-sans text-xs">
          <div className="bg-navy-900 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wrench className="w-4 h-4 text-blue-400" />
              <span className="text-slate-200 font-semibold text-[11px]">
                Engineering CMMS — Work Order Interface
              </span>
            </div>
            <span className="text-[10px] text-blue-300 bg-blue-950/60 px-2 py-0.5 rounded border border-blue-800/60 font-mono">
              Prototype UI
            </span>
          </div>

          <div className="p-4 bg-[#040C16] space-y-3">
            <div className="bg-navy-900/90 p-3 rounded-lg border border-slate-800 flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-white">Work Order: Equipment Maintenance Inspection</span>
                  <span className="text-[10px] bg-brand-blue/20 text-blue-300 px-1.5 py-0.5 rounded">Scheduled</span>
                </div>
                <div className="text-[11px] text-slate-400">Asset Checklist • Technician Assignment Workflow</div>
              </div>
              <span className="text-brand-cyan text-xs font-mono font-semibold">In Progress</span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-[10px] text-center font-mono">
              <div className="bg-navy-950 p-2 rounded border border-slate-800">
                <span className="text-slate-500 block">Work Orders</span>
                <span className="text-emerald-400 font-bold text-xs mt-0.5 block">Configurable</span>
              </div>
              <div className="bg-navy-950 p-2 rounded border border-slate-800">
                <span className="text-slate-500 block">Schedules</span>
                <span className="text-brand-cyan font-bold text-xs mt-0.5 block">Preventive</span>
              </div>
              <div className="bg-navy-950 p-2 rounded border border-slate-800">
                <span className="text-slate-500 block">Parts Directory</span>
                <span className="text-brand-teal font-bold text-xs mt-0.5 block">Cataloged</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'inventory':
      return (
        <div className="w-full bg-[#071322] border border-cyan-400/40 rounded-xl overflow-hidden shadow-2xl font-sans text-xs">
          <div className="bg-navy-900 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-brand-cyan" />
              <span className="text-slate-200 font-semibold text-[11px]">
                Asset & Warranty Hub — Catalog Interface
              </span>
            </div>
            <span className="text-[10px] text-brand-cyan bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/60 font-mono">
              Prototype UI
            </span>
          </div>

          <div className="p-4 bg-[#040C16] space-y-3">
            <div className="bg-navy-900/90 p-3 rounded-lg border border-slate-800 flex items-center justify-between">
              <div>
                <div className="font-semibold text-white text-xs">Hardware Asset Record</div>
                <div className="text-[11px] text-slate-400 font-mono">Serial Tracking • Location Assignment</div>
              </div>
              <div className="text-right">
                <div className="text-xs font-semibold text-emerald-400">Tracking Active</div>
                <div className="text-[10px] text-slate-400">Expiration Schedule</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="bg-navy-950 p-2.5 rounded border border-slate-800 flex items-center justify-between">
                <span className="text-slate-400">Asset Tracking</span>
                <span className="text-brand-cyan font-mono font-bold">Centralized Registry</span>
              </div>
              <div className="bg-navy-950 p-2.5 rounded border border-slate-800 flex items-center justify-between">
                <span className="text-slate-400">Vendor Records</span>
                <span className="text-brand-teal font-mono font-bold">Catalog Linked</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'game':
      return (
        <div className="w-full bg-[#071322] border border-brand-cyan/40 rounded-xl overflow-hidden shadow-2xl font-sans text-xs">
          <div className="bg-navy-900 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80 shrink-0" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80 shrink-0" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 shrink-0" />
              <span className="text-slate-200 font-semibold text-[11px] ml-2 flex items-center gap-1.5 truncate">
                <Gamepad2 className="w-3.5 h-3.5 text-brand-cyan shrink-0" />
                <span className="truncate">Kids Learning Adventure</span>
              </span>
            </div>
            <span className="text-[10px] text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/60 font-mono whitespace-nowrap shrink-0">
              Available on Google Play
            </span>
          </div>

          <div className="p-4 bg-[#040C16] space-y-3">
            <div className="bg-gradient-to-r from-navy-900/90 to-navy-950 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-blue/30 via-brand-cyan/20 to-brand-teal/20 border border-brand-cyan/40 flex items-center justify-center text-brand-cyan shadow-inner">
                  <Gamepad2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-heading font-bold text-white text-sm flex items-center gap-1.5">
                    Kids Learning Adventure
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  </div>
                  <div className="text-[11px] text-slate-400 font-sans">
                    Educational Game • Android Platform
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1 text-amber-400">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <Star className="w-3.5 h-3.5 fill-amber-400" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-[11px]">
              <div className="bg-navy-950 p-2.5 rounded border border-slate-800 flex flex-col justify-center">
                <span className="text-slate-400 text-[10px]">Platform</span>
                <span className="text-brand-cyan font-mono font-bold mt-0.5">Android</span>
              </div>
              <div className="bg-navy-950 p-2.5 rounded border border-slate-800 flex flex-col justify-center">
                <span className="text-slate-400 text-[10px]">Developer</span>
                <span className="text-brand-teal font-mono font-bold mt-0.5 truncate">Aliyan Games</span>
              </div>
              <div className="bg-navy-950 p-2.5 rounded border border-slate-800 flex flex-col justify-center">
                <span className="text-slate-400 text-[10px]">Company</span>
                <span className="text-white font-mono font-bold mt-0.5 truncate">Digital Frontier</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'vpn':
      return (
        <div className="w-full bg-[#071322] border border-brand-teal/40 rounded-xl overflow-hidden shadow-2xl font-sans text-xs">
          <div className="bg-navy-900 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80 shrink-0" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80 shrink-0" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 shrink-0" />
              <span className="text-slate-200 font-semibold text-[11px] ml-2 flex items-center gap-1.5 truncate">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-teal shrink-0" />
                <span className="truncate">DF Stealth VPN — Fast Unblock</span>
              </span>
            </div>
            <span className="text-[10px] text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/60 font-mono whitespace-nowrap shrink-0">
              Available on Google Play
            </span>
          </div>

          <div className="p-4 bg-[#040C16] space-y-3">
            <div className="bg-gradient-to-r from-navy-900/90 to-navy-950 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-teal/30 via-brand-cyan/20 to-brand-blue/20 border border-brand-teal/40 flex items-center justify-center text-brand-teal shadow-inner">
                  <Lock className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-heading font-bold text-white text-sm flex items-center gap-1.5">
                    DF Stealth VPN
                    <Zap className="w-3.5 h-3.5 text-brand-cyan" />
                  </div>
                  <div className="text-[11px] text-slate-400 font-sans">
                    Obfuscated WireGuard • 1-Tap Encrypted Tunnel
                  </div>
                </div>
              </div>
              <span className="px-2 py-1 rounded bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-[10px] font-mono font-semibold">
                No-Logs
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-[11px]">
              <div className="bg-navy-950 p-2.5 rounded border border-slate-800 flex flex-col justify-center">
                <span className="text-slate-400 text-[10px]">Protocol</span>
                <span className="text-brand-cyan font-mono font-bold mt-0.5">WireGuard</span>
              </div>
              <div className="bg-navy-950 p-2.5 rounded border border-slate-800 flex flex-col justify-center">
                <span className="text-slate-400 text-[10px]">Cipher</span>
                <span className="text-brand-teal font-mono font-bold mt-0.5 truncate">ChaCha20</span>
              </div>
              <div className="bg-navy-950 p-2.5 rounded border border-slate-800 flex flex-col justify-center">
                <span className="text-slate-400 text-[10px]">Platform</span>
                <span className="text-white font-mono font-bold mt-0.5 truncate">Android</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'arcade':
      return (
        <div className="w-full bg-[#071322] border border-purple-400/40 rounded-xl overflow-hidden shadow-2xl font-sans text-xs">
          <div className="bg-navy-900 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80 shrink-0" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80 shrink-0" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 shrink-0" />
              <span className="text-slate-200 font-semibold text-[11px] ml-2 flex items-center gap-1.5 truncate">
                <Rocket className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                <span className="truncate">Star Vanguard — Neon Space Shooter</span>
              </span>
            </div>
            <span className="text-[10px] text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/60 font-mono whitespace-nowrap shrink-0">
              Available on Google Play
            </span>
          </div>

          <div className="p-4 bg-[#040C16] space-y-3">
            <div className="bg-gradient-to-r from-purple-950/50 via-navy-900/90 to-navy-950 p-3.5 rounded-xl border border-purple-500/30 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/30 via-brand-blue/20 to-brand-cyan/20 border border-purple-400/40 flex items-center justify-center text-purple-300 shadow-inner shrink-0">
                  <Rocket className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <div className="font-heading font-bold text-white text-sm flex items-center gap-1.5">
                    <span>Star Vanguard</span>
                    <Sparkles className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                  </div>
                  <div className="text-[11px] text-slate-400 font-sans truncate">
                    3 Starfighters • Boss Rush • Hyper 1.5x
                  </div>
                </div>
              </div>
              <span className="px-2 py-1 rounded bg-purple-500/20 border border-purple-400/40 text-purple-300 text-[10px] font-mono font-semibold whitespace-nowrap shrink-0">
                Arcade
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-[11px]">
              <div className="bg-navy-950 p-2.5 rounded border border-slate-800 flex flex-col justify-center">
                <span className="text-slate-400 text-[10px]">Platform</span>
                <span className="text-purple-300 font-mono font-bold mt-0.5">Android</span>
              </div>
              <div className="bg-navy-950 p-2.5 rounded border border-slate-800 flex flex-col justify-center">
                <span className="text-slate-400 text-[10px]">Developer</span>
                <span className="text-brand-teal font-mono font-bold mt-0.5 truncate">Aliyan Games</span>
              </div>
              <div className="bg-navy-950 p-2.5 rounded border border-slate-800 flex flex-col justify-center">
                <span className="text-slate-400 text-[10px]">Company</span>
                <span className="text-white font-mono font-bold mt-0.5 truncate">Digital Frontier</span>
              </div>
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
};
