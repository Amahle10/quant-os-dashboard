import React, { useState } from 'react';
import { 
  ShieldCheck, Briefcase, TrendingUp, CheckCircle, ArrowRight,
  Database, Play, Radio, Cpu, Layers, FileSpreadsheet, AlertTriangle
} from 'lucide-react';

export default function App() {
  // Global States representing a live asset moving through a pipeline
  const [currentRole, setCurrentRole] = useState('auditor'); // auditor | manager | trader
  const [selectedAsset, setSelectedAsset] = useState({
    ticker: "JSE:NPN",
    name: "Naspers Limited",
    status: "Awaiting Audit Verification",
    auditPassed: false,
    strategyLocked: false,
    allocatedCapital: 0,
    tradeExecuted: false
  });

  // Action Function 1: Auditor signs off on structural spreadsheet numbers
  const handleVerifyAudit = () => {
    setSelectedAsset(prev => ({
      ...prev,
      status: "Verified & Assigned to Portfolio Manager",
      auditPassed: true
    }));
    alert(`AUDIT SUCCESSFUL: ${selectedAsset.ticker} verified. Routing matrix to Portfolio Manager workspace.`);
    setCurrentRole('manager'); // Auto-route to next step for UX demonstration
  };

  // Action Function 2: Portfolio Manager commits capital and model variables
  const handleLockStrategy = (amount) => {
    if (!selectedAsset.auditPassed) {
      alert("ERROR: Cannot allocate capital. Asset requires signed Auditor clearance first.");
      return;
    }
    setSelectedAsset(prev => ({
      ...prev,
      status: "Strategy Locked. Dispatched to Trading Desk.",
      strategyLocked: true,
      allocatedCapital: amount
    }));
    alert(`STRATEGY COMMITTED: R ${amount.toLocaleString()} allocated. Asset routed to Live Trader Desk.`);
    setCurrentRole('trader');
  };

  // Action Function 3: Trader executes the final pipeline order
  const handleExecuteTrade = () => {
    if (!selectedAsset.strategyLocked) {
      alert("ERROR: Trading desk blocked. Missing signed PM allocation token.");
      return;
    }
    setSelectedAsset(prev => ({
      ...prev,
      status: "ORDER COMPLETED & ACTIVE IN MARKET",
      tradeExecuted: true
    }));
    alert(`ORDER FIRED: Executed market block at optimized slippage bounds.`);
  };

  return (
    <div className="min-h-screen bg-[#060913] text-[#b4c3d6] font-mono flex flex-col">
      
      {/* 1. GLOBAL WORKSPACE MONITOR BAR (Persistent Observability) */}
      <header className="h-14 bg-[#0d1324] border-b border-[#1f2d4d] flex items-center justify-between px-6">
        <div className="flex items-center space-x-3 text-emerald-400">
          <Cpu size={18} className="animate-pulse" />
          <span className="font-black text-xs tracking-wider">DATADIG_ASSET_NODE v2.4</span>
        </div>

        {/* Global Asset Status Tracker - Shared across workspaces */}
        <div className="flex items-center space-x-4 text-xs bg-[#121a30] px-4 py-1.5 rounded border border-[#23355c]">
          <div><span className="text-gray-500">Asset Context:</span> <span className="text-white font-bold">{selectedAsset.ticker}</span></div>
          <div className="w-px h-4 bg-[#1f2d4d]" />
          <div>
            <span className="text-gray-500">Workflow Pipeline State:</span>{' '}
            <span className={`font-bold uppercase ${selectedAsset.tradeExecuted ? 'text-emerald-400' : 'text-amber-400'}`}>
              {selectedAsset.status}
            </span>
          </div>
        </div>

        <div className="text-[11px] text-gray-500">Node Cluster: <span className="text-white">JHB-MAIN</span></div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        
        {/* 2. LIVE ROLE CONTROLLER SIDEBAR */}
        <aside className="w-64 bg-[#0a0f1d] border-r border-[#1a2642] p-4 flex flex-col space-y-2 select-none">
          <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest px-2 mb-2">Active Org Roles</div>
          
          <button 
            onClick={() => setCurrentRole('auditor')}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded text-xs text-left border transition-all ${
              currentRole === 'auditor' ? 'bg-[#1b2640] text-white border-cyan-500 font-bold' : 'bg-transparent border-transparent hover:bg-[#10172a]'
            }`}
          >
            <div className="flex items-center space-x-2">
              <ShieldCheck size={14} className={selectedAsset.auditPassed ? "text-emerald-400" : "text-cyan-400"} />
              <span>1. Compliance Auditor</span>
            </div>
            {selectedAsset.auditPassed && <span className="text-[9px] bg-emerald-950 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-800">DONE</span>}
          </button>

          <button 
            onClick={() => setCurrentRole('manager')}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded text-xs text-left border transition-all ${
              currentRole === 'manager' ? 'bg-[#1b2640] text-white border-purple-500 font-bold' : 'bg-transparent border-transparent hover:bg-[#10172a]'
            }`}
          >
            <div className="flex items-center space-x-2">
              <Briefcase size={14} className={selectedAsset.strategyLocked ? "text-emerald-400" : "text-purple-400"} />
              <span>2. Portfolio Manager</span>
            </div>
            {selectedAsset.strategyLocked && <span className="text-[9px] bg-emerald-950 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-800">DONE</span>}
          </button>

          <button 
            onClick={() => setCurrentRole('trader')}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded text-xs text-left border transition-all ${
              currentRole === 'trader' ? 'bg-[#1b2640] text-white border-amber-500 font-bold' : 'bg-transparent border-transparent hover:bg-[#10172a]'
            }`}
          >
            <div className="flex items-center space-x-2">
              <TrendingUp size={14} className={selectedAsset.tradeExecuted ? "text-emerald-400" : "text-amber-400"} />
              <span>3. Execution Trader</span>
            </div>
            {selectedAsset.tradeExecuted && <span className="text-[9px] bg-emerald-950 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-800">LIVE</span>}
          </button>
        </aside>

        {/* 3. DYNAMIC WORKSPACE SLOTS */}
        <main className="flex-1 p-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-3 gap-6 bg-[#070b16]">
          
          {/* LEFT & CENTER SLOTS: ROLE SPECIFIC PANELS */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* AUDITOR CONSOLE */}
            {currentRole === 'auditor' && (
              <div className="space-y-4">
                <div className="border border-[#1f2d4d] bg-[#0c1224] p-4 rounded">
                  <h2 className="text-sm font-bold text-white mb-1 flex items-center gap-2"><Database size={16} className="text-cyan-400" /> Granular Asset Datasheet Verification Matrix</h2>
                  <p className="text-xs text-gray-400 mb-4">Audit internal ledger limits, balances, and corporate governance compliance metrics before clearing capital pipelines.</p>
                  
                  <div className="overflow-hidden border border-[#1b2640] rounded text-xs">
                    <div className="grid grid-cols-3 bg-[#111930] p-2 text-gray-400 border-b border-[#1b2640] font-bold text-[11px]">
                      <div>Metric Ledger Key</div>
                      <div className="text-right">Reported Value</div>
                      <div className="text-right">Compliance Target</div>
                    </div>
                    <div className="p-2 grid grid-cols-3 border-b border-[#141d34]">
                      <div className="text-gray-300">Net Asset Spread Balance</div>
                      <div className="text-right text-white font-bold">R 450,112,000</div>
                      <div className="text-right text-gray-500">&gt; R 250M</div>
                    </div>
                    <div className="p-2 grid grid-cols-3 border-b border-[#141d34]">
                      <div className="text-gray-300">FICA System Identity Token</div>
                      <div className="text-right text-emerald-400 font-bold">VERIFIED</div>
                      <div className="text-right text-gray-500">Enforced</div>
                    </div>
                    <div className="p-2 grid grid-cols-3">
                      <div className="text-gray-300">Intraday Volatility Coefficient</div>
                      <div className="text-right text-white font-bold">1.42%</div>
                      <div className="text-right text-gray-500">&lt; 3.50%</div>
                    </div>
                  </div>
                </div>

                {/* AUDITOR ACTION PANEL */}
                <div className="p-4 bg-[#0c1224] border border-cyan-900 rounded flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xs font-bold text-white uppercase">Verification Action Token</h3>
                    <p className="text-[11px] text-gray-400">Signing confirms spreadsheet precision and advances the target matrix to Strategy Allocation.</p>
                  </div>
                  <button 
                    onClick={handleVerifyAudit}
                    disabled={selectedAsset.auditPassed}
                    className={`px-4 py-2 rounded text-xs font-bold flex items-center space-x-2 border-none font-mono cursor-pointer transition-all ${
                      selectedAsset.auditPassed ? 'bg-emerald-950 text-emerald-400 opacity-60' : 'bg-cyan-600 text-white hover:bg-cyan-500'
                    }`}
                  >
                    <CheckCircle size={14} />
                    <span>{selectedAsset.auditPassed ? "Audit Cleared" : "Sign & Dispatched to PM"}</span>
                  </button>
                </div>
              </div>
            )}

            {/* PORTFOLIO MANAGER CONSOLE */}
            {currentRole === 'manager' && (
              <div className="space-y-4">
                <div className="border border-[#1f2d4d] bg-[#0c1224] p-4 rounded space-y-4">
                  <div>
                    <h2 className="text-sm font-bold text-white mb-1 flex items-center gap-2"><Layers size={16} className="text-purple-400" /> Algorithmic Optimization & Capital Limits Canvas</h2>
                    <p className="text-xs text-gray-400">Calculate trade sizing matrices and apply machine learning projections to current fund allocations.</p>
                  </div>

                  <div className="bg-[#050811] p-3 rounded border border-[#141d34] text-xs">
                    <span className="text-[10px] text-purple-400 block mb-1 font-bold">// Predictive Execution Rules Block</span>
                    <p className="text-purple-300 font-sans leading-relaxed">
                      IF <span className="text-white">asset.volatility</span> &lt; 2.0% AND <span className="text-white">asset.auditStatus</span> === CLEAR <br />
                      THEN calculate optimal sizing coefficient based on fund risk weights. Trigger pipeline deployment token.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div className="bg-[#11182e] p-3 rounded border border-[#1e2a4a]">
                      <span className="text-gray-500 block text-[10px]">Algorithm Predicted Upside</span>
                      <span className="text-sm font-bold text-emerald-400">+14.6% Alpha Margin</span>
                    </div>
                    <div className="bg-[#11182e] p-3 rounded border border-[#1e2a4a]">
                      <span className="text-gray-500 block text-[10px]">Max Drawdown Ceiling Variance</span>
                      <span className="text-sm font-bold text-white">2.5% Absolute Cutoff</span>
                    </div>
                  </div>
                </div>

                {/* PORTFOLIO MANAGER ACTION PANEL */}
                <div className="p-4 bg-[#0c1224] border border-purple-900 rounded flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xs font-bold text-white uppercase">Commit Mandate & Strategy Allocation</h3>
                    <p className="text-[11px] text-gray-400">Locks current calculation variables and maps a maximum R5,000,000 block ticket to the trading array.</p>
                  </div>
                  <button 
                    onClick={() => handleLockStrategy(5000000)}
                    disabled={selectedAsset.strategyLocked}
                    className={`px-4 py-2 rounded text-xs font-bold flex items-center space-x-2 border-none font-mono cursor-pointer transition-all ${
                      selectedAsset.strategyLocked ? 'bg-emerald-950 text-emerald-400 opacity-60' : 'bg-purple-600 text-white hover:bg-purple-500'
                    }`}
                  >
                    <Play size={12} fill="currentColor" />
                    <span>{selectedAsset.strategyLocked ? "Allocation Locked" : "Authorize Allocation Ticket"}</span>
                  </button>
                </div>
              </div>
            )}

            {/* EXECUTION TRADER CONSOLE */}
            {currentRole === 'trader' && (
              <div className="space-y-4">
                <div className="border border-[#1f2d4d] bg-[#0c1224] p-4 rounded space-y-4">
                  <div>
                    <h2 className="text-sm font-bold text-white mb-1 flex items-center gap-2"><Radio size={16} className="text-amber-400" /> Live Market Terminal & Telemetry Feed</h2>
                    <p className="text-xs text-gray-400">Inspect live electronic order fills, pipeline latency markers, and visual chart paths.</p>
                  </div>

                  {/* Visual Chart Graphic Representation */}
                  <div className="h-28 bg-[#050811] rounded border border-[#16213a] p-3 flex items-end justify-between text-[9px] text-gray-600">
                    <div>R 3,110<div className="h-8 w-6 bg-cyan-950/30 border-t border-cyan-500 mt-1" /></div>
                    <div>R 3,115<div className="h-14 w-6 bg-cyan-950/30 border-t border-cyan-500 mt-1" /></div>
                    <div>R 3,122<div className="h-20 w-6 bg-cyan-950/30 border-t border-cyan-500 mt-1" /></div>
                    <div className="text-amber-400 font-bold">LIVE: R 3,125.40<div className="h-24 w-6 bg-amber-500/50 border-t-2 border-amber-400 mt-1" /></div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-[11px]">
                    <div className="bg-[#11192e] p-2 rounded text-center">
                      <span className="text-gray-500 block text-[9px]">Slippage Buffer</span>
                      <span className="text-white font-mono font-bold">0.02%</span>
                    </div>
                    <div className="bg-[#11192e] p-2 rounded text-center">
                      <span className="text-gray-500 block text-[9px]">Execution Latency</span>
                      <span className="text-white font-mono font-bold">12ms</span>
                    </div>
                    <div className="bg-[#11192e] p-2 rounded text-center">
                      <span className="text-gray-500 block text-[9px]">Target Load Volume</span>
                      <span className="text-amber-400 font-mono font-bold">R {selectedAsset.allocatedCapital.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* TRADER ACTION PANEL */}
                <div className="p-4 bg-[#0c1224] border border-amber-900 rounded flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xs font-bold text-white uppercase">Execute Direct Block Order</h3>
                    <p className="text-[11px] text-gray-400">Routes the authorized allocation straight to exchange matching systems.</p>
                  </div>
                  <button 
                    onClick={handleExecuteTrade}
                    disabled={selectedAsset.tradeExecuted}
                    className={`px-4 py-2 rounded text-xs font-bold flex items-center space-x-2 border-none font-mono cursor-pointer transition-all ${
                      selectedAsset.tradeExecuted ? 'bg-emerald-950 text-emerald-400 opacity-60' : 'bg-amber-600 text-white hover:bg-amber-500'
                    }`}
                  >
                    <Radio size={12} />
                    <span>{selectedAsset.tradeExecuted ? "Order Complete" : "Fire Order Ticket"}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT SLOT: UNIVERSAL PLATFORM META INFRASTRUCTURE */}
          <div className="space-y-4">
            <div className="bg-[#0b1021] border border-[#1a2744] p-4 rounded space-y-4">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <FileSpreadsheet size={14} className="text-gray-400" /> Platform Modularity Bus
              </h3>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                Like Datadig, actions executed in one dashboard populate globally across the systemic environment state instantly.
              </p>
              
              <div className="space-y-2 text-[11px]">
                <div className="p-2.5 rounded bg-[#060913] border border-[#16213a] flex items-center justify-between">
                  <span className="text-gray-500">Audit Status Check:</span>
                  <span className={selectedAsset.auditPassed ? "text-emerald-400 font-bold" : "text-amber-500"}>
                    {selectedAsset.auditPassed ? "PASSED" : "PENDING"}
                  </span>
                </div>
                <div className="p-2.5 rounded bg-[#060913] border border-[#16213a] flex items-center justify-between">
                  <span className="text-gray-500">Capital Sizing Token:</span>
                  <span className="text-white font-mono font-bold">R {selectedAsset.allocatedCapital.toLocaleString()}</span>
                </div>
                <div className="p-2.5 rounded bg-[#060913] border border-[#16213a] flex items-center justify-between">
                  <span className="text-gray-500">Live Telemetry State:</span>
                  <span className={selectedAsset.tradeExecuted ? "text-emerald-400 font-bold" : "text-gray-500"}>
                    {selectedAsset.tradeExecuted ? "POSITION_ACTIVE" : "INACTIVE_STAGED"}
                  </span>
                </div>
              </div>

              <div className="p-3 rounded bg-amber-950/30 border border-amber-900/50 flex gap-2.5 text-[11px] text-amber-300 leading-normal">
                <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                <div>
                  <strong>Workflow Sandbox Rule:</strong> Use the left sidebar to manually hop roles, or trigger action functions inside each page to watch data move down the pipeline.
                </div>
              </div>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}