import React from 'react';
import { Activity, Server, ShieldCheck } from 'lucide-react';

const AdminVisualizations = () => {
  return (
    <div className="pb-12 space-y-8 pt-4 animate-fade-in">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-gaming-accent/30 pb-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-white flex items-center gap-3">
            <Activity className="text-gaming-accent" size={32} />
            System Analytics
          </h1>
          <p className="text-gaming-muted mt-1">High-level graphical overview of platform health and metrics.</p>
        </div>
        <div className="bg-gaming-accent/20 text-gaming-accent border border-gaming-accent/50 px-4 py-2 rounded-lg font-bold text-sm tracking-widest flex items-center gap-2 uppercase shadow-[0_0_15px_rgba(255,0,85,0.2)]">
          <ShieldCheck size={16} />
          Admin clearance
        </div>
      </div>

      <div className="glass-panel p-10 rounded-2xl flex flex-col items-center justify-center min-h-[400px] text-center border border-red-900/30">
        <Server size={64} className="text-gaming-accent opacity-50 mb-6" />
        <h2 className="text-2xl font-bold text-white mb-2">Admin Dashboards & Charts</h2>
        <p className="text-gaming-muted max-w-md">
          This dedicated visualization area will feature server health, global matchmaking concurrency, and platform-wide engagement graphs.
          (These are system-wide operations, keeping you isolated from the standard player UI).
        </p>
      </div>
    </div>
  );
};

export default AdminVisualizations;
