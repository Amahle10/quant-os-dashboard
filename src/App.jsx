import React, { useState } from 'react';
import { 
  FolderOpen, Table, Sliders, Activity, Play, CheckCircle2, 
  Code, FileText, Network, ShieldAlert, Cpu, Layers, 
  Search, FileSpreadsheet, TrendingUp, AlertCircle, ArrowRight
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('portfolio');
  
  // 1. INPUT PHASE: The Assigned Corporate Portfolio List
  const [selectedAsset, setSelectedAsset] = useState({ id: "JSE:NPN", name: "Naspers Limited", sector: "Technology & Internet" });
  const portfolioList = [
    { id: "JSE:NPN", name: "Naspers Limited", sector: "Technology & Internet", marketCap: "R 1.4T" },
    { id: "JSE:CPI", name: "Capitec Bank Holdings", sector: "Financial Services", marketCap: "R 280B" },
    { id: "JSE:SOL", name: "Sasol Limited", sector: "Energy & Chemicals", marketCap: "R 94B" },
    { id: "JSE:ANG", name: "AngloGold Ashanti", sector: "Mining & Precious Metals", marketCap: "R 185B" }
  ];

  // 2. DATASHEET CHECK PHASE: Numeric Matrices for the Selected Target Company
  const financialDataMatrices = {
    "JSE:NPN": [
      { metric: "Price-to-Earnings Ratio", value: "24.5x", benchmark: "21.0x", evaluation: "Premium" },
      { metric: "Free Cash Flow Growth Rate", value: "+18.4%", benchmark: "+12.0%", evaluation: "Outperforming" },
      { metric: "Implied Yield Margin Spike", value: "4.12%", benchmark: "3.50%", evaluation: "Alpha Identified" },
      { metric: "Systemic FICA/AML Audit Check", value: "PASSED", benchmark: "Enforced", evaluation: "Compliant" }
    ],
    "JSE:CPI": [
      { metric: "Net Interest Margin Margin", value: "8.2%", benchmark: "6.5%", evaluation: "High Efficiency" },
      { metric: "Return on Invested Equity (ROE)", value: "26.1%", benchmark: "18.0%", evaluation: "Outperforming" },
      { metric: "Asset Liquidity Reserve Vector", value: "R 42B", benchmark: "R 30B", evaluation: "Optimal Buffer" },
      { metric: "Systemic FICA/AML Audit Check", value: "PASSED", benchmark: "Enforced", evaluation: "Compliant" }
    ]
  };

  const currentMatrix = financialDataMatrices[selectedAsset.id] || financialDataMatrices["JSE:NPN"];

  return (
    <div className="min-h-screen bg-[#080c14] text-[#b0bed0] font-mono flex flex-col">
      {/* PERSISTENT RUNTIME ENGINE TOPPING BAR */}
      <header className="h-14 bg-[#0f1422] border-b border-[#1f2b44] flex items-center justify-between px-6 select-none">
        <div className="flex items-center space-x-3 text-cyan-400">
          <Cpu size={20} className="animate-pulse" />
          <span className="font-bold tracking-widest text-xs">SOVEREIGN_WORKFLOW_OS v4.0</span>
        </div>
        <div className="flex items-center space-x-2 bg-[#171f33] px-3 py-1 rounded border border-[#263554] text-[11px]">
          <span className="text-gray-500">Active Workflow Context Target:</span>
          <span className="text-amber-400 font-bold">{selectedAsset.id} ({selectedAsset.name})</span>
        </div>
        <div className="text-[11px] text-gray-400 font-sans">Region: <span className="font-bold text-white">af-south-1 (JHB Core)</span></div>
      </header>

      {/* CORE FOUR-STEP WORKFLOW NAVIGATOR */}
      <div className="bg-[#0c101b] border-b border-[#1a243a] p-2 flex space-x-2 select-none">
        <button 
          onClick={() => setActiveTab('portfolio')}
          className={`flex items-center space-x-2 px-4 py-2 rounded text-xs transition-all ${activeTab === 'portfolio' ? 'bg-[#18233c] text-white border-b-2 border-cyan-400' : 'text-gray-500 hover:bg-[#111827]'}`}
        >
          <FolderOpen size={14} />
          <span>[STEP 1] Portfolio Allocation Target</span>
        </button>
        <div className="flex items-center text-gray-700 font-sans"><ArrowRight size={14} /></div>
        
        <button 
          onClick={() => setActiveTab('datasheet')}
          className={`flex items-center space-x-2 px-4 py-2 rounded text-xs transition-all ${activeTab === 'datasheet' ? 'bg-[#18233c] text-white border-b-2 border-cyan-400' : 'text-gray-500 hover:bg-[#111827]'}`}
        >
          <Table size={14} />
          <span>[STEP 2] Numerical Datasheet Review</span>
        </button>
        <div className="flex items-center text-gray-700 font-sans"><ArrowRight size={14} /></div>

        <button 
          onClick={() => setActiveTab('studio')}
          className={`flex items-center space-x-2 px-4 py-2 rounded text-xs transition-all ${activeTab === 'studio' ? 'bg-[#18233c] text-white border-b-2 border-cyan-400' : 'text-gray-500 hover:bg-[#111827]'}`}
        >
          <Sliders size={14} />
          <span>[STEP 3] Algorithm Predictor Studio</span>
        </button>
        <div className="flex items-center text-gray-700 font-sans"><ArrowRight size={14} /></div>

        <button 
          onClick={() => setActiveTab('telemetry')}
          className={`flex items-center space-x-2 px-4 py-2 rounded text-xs transition-all ${activeTab === 'telemetry' ? 'bg-[#18233c] text-white border-b-2 border-cyan-400' : 'text-gray-500 hover:bg-[#111827]'}`}
        >
          <Activity size={14} />
          <span>[STEP 4] Live Telemetry Monitoring</span>
        </button>
      </div>

      {/* CORE TRANSACTION SLICE GRAPH/WORKSPACE PANELS */}
      <main className="p-6 flex-1 overflow-y-auto">
        
        {/* STEP 1 WORKSPACE PANEL: THE PORTFOLIO INTAKE MODULE */}
        {activeTab === 'portfolio' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">Target Asset Allocations Registry</h2>
              <p className="text-xs text-gray-400">Select an asset from the mandated portfolio ledger list to map downstream predictive models and numerical checks.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {portfolioList.map((asset) => (
                <div 
                  key={asset.id}
                  onClick={() => setSelectedAsset(asset)}
                  className={`p-4 rounded border cursor-pointer transition-all ${selectedAsset.id === asset.id ? 'bg-[#121c33] border-cyan-500 shadow-lg' : 'bg-[#0f1422] border-[#202c46] hover:bg-[#151c30]'}`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="bg-[#1c2742] text-cyan-400 text-[10px] font-bold px-2 py-0.5 rounded tracking-wide border border-[#2c3e66]">{asset.id}</span>
                      <h3 className="text-sm font-bold text-white mt-2">{asset.name}</h3>
                      <p className="text-[11px] text-gray-500 font-sans mt-0.5">{asset.sector}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-gray-500 block font-sans">Market Quota Size</span>
                      <span className="text-xs font-bold text-gray-300 font-mono">{asset.marketCap}</span>
                    </div>
                  </div>
                  {selectedAsset.id === asset.id && (
                    <div className="mt-3 pt-2 border-t border-[#1d2d52] text-[10px] text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 size={12} /> Ready for Numeric Evaluation Pipeline Matrix
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2 WORKSPACE PANEL: INDIVIDUAL SPREADSHEET NUMBERS CHECK */}
        {activeTab === 'datasheet' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-base font-bold text-white flex items-center gap-2">Core Financial Metrics Sheet Verification</h2>
                <p className="text-xs text-gray-400">Audit granular spreadsheet vectors mapped for <span className="text-cyan-400 font-bold">{selectedAsset.name} ({selectedAsset.id})</span>.</p>
              </div>
              <span className="text-[10px] bg-[#1a1c10] border border-[#4c4217] text-amber-400 px-2.5 py-1 rounded">Source Array: Institutional Data Lake</span>
            </div>

            <div className="bg-[#0f1422] border border-[#1f2b44] rounded overflow-hidden">
              <table className="w-full text-left text-xs font-mono border-collapse">
                <thead>
                  <tr className="bg-[#151c30] border-b border-[#1f2b44] text-gray-400 text-[11px]">
                    <th className="p-3">Spreadsheet Balance Metric Variable</th>
                    <th className="p-3 text-right">Extracted Numerical Value</th>
                    <th className="p-3 text-right">Regional Risk Baseline Target</th>
                    <th className="p-3 text-center">Variance Classification Vector</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1f2b44] text-gray-300">
                  {currentMatrix.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#141b2d]/40">
                      <td className="p-3 text-gray-300 flex items-center gap-2">
                        <FileSpreadsheet size={13} className="text-blue-400" /> {row.metric}
                      </td>
                      <td className="p-3 text-right font-bold text-white">{row.value}</td>
                      <td className="p-3 text-right text-gray-500">{row.benchmark}</td>
                      <td className="p-3 text-center">
                        <span className={`text-[10px] px-2 py-0.5 rounded border font-sans ${
                          row.evaluation === 'Outperforming' || row.evaluation === 'Alpha Identified' ? 'bg-emerald-950/50 text-emerald-400 border-emerald-900' :
                          row.evaluation === 'Premium' ? 'bg-cyan-950/50 text-cyan-400 border-cyan-900' : 'bg-blue-950/50 text-blue-400 border-blue-900'
                        }`}>{row.evaluation}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* STEP 3 WORKSPACE PANEL: RUN PREDICTIVE MATHEMATICS ALGORITHMS */}
        {activeTab === 'studio' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-bold text-white">Execution Strategy Formulation Canvas</h2>
              <p className="text-xs text-gray-400">Apply structural machine code instructions to predict asset paths and evaluate algorithmic transaction parameters.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-[#0f1422] border border-[#1f2b44] rounded overflow-hidden flex flex-col">
                <div className="bg-[#151c30] border-b border-[#1f2b44] px-4 py-2 text-xs text-gray-300 flex justify-between items-center">
                  <span>predictive_modeling_engine.js</span>
                  <span className="text-[10px] text-purple-400">Compiler Active</span>
                </div>
                <textarea
                  readOnly
                  value={
`// Macro Execution Parameter Model for ${selectedAsset.id}
export async function calculateAlphaPrediction(matrixFrame) {
  const momentumVector = matrixFrame.varianceCoefficient * 1.44;
  const hardCapitalDrawdownThreshold = 0.025; // 2.5% standard hard stop
  
  if (momentumVector > hardCapitalDrawdownThreshold) {
    return {
      recommendedAction: "TRIGGER_BLOCK_EXECUTION",
      targetClipVolume: 75000,
      routingChannel: "JSE_EQUITIES_PRIMARY"
    };
  }
  return { recommendedAction: "HOLD_PORTFOLIO_STATE" };
}`}
                  className="w-full h-56 bg-[#06090f] p-4 text-xs text-purple-300 font-mono resize-none focus:outline-none border-none leading-relaxed"
                />
              </div>

              <div className="bg-[#0f1422] border border-[#1f2b44] p-4 rounded h-fit space-y-4">
                <h3 className="text-xs font-bold text-white uppercase tracking-wide flex items-center gap-1.5"><Sliders size={13} className="text-purple-400" /> Pipeline Controls</h3>
                <div>
                  <label className="block text-[10px] text-gray-500 mb-1">Assigned Jira Audit Tracker Key</label>
                  <input readOnly type="text" value="FIN-MA-2026-904" className="w-full bg-[#06090f] border border-[#1f2b44] rounded p-2 text-xs text-gray-400 font-mono focus:outline-none" />
                </div>
                <div>
                  <label className="block text-[10px] text-gray-500 mb-1">Intraday Capital Execution Ceiling</label>
                  <span className="block text-xs text-white bg-[#06090f] p-2 rounded border border-[#1f2b44] font-bold">R 10,000,000 max load</span>
                </div>
                <button 
                  onClick={() => alert(`STRATEGY SIMULATION COMPLETE:\nPredictive modeling array verified for ${selectedAsset.id}. Execution pipeline packed successfully.`)}
                  className="w-full bg-purple-700 hover:bg-purple-600 text-white font-bold py-2 px-4 rounded text-xs transition-all border-none cursor-pointer flex items-center justify-center space-x-2 font-mono"
                >
                  <Play size={12} fill="currentColor" />
                  <span>Execute Predictor Model Simulation</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4 WORKSPACE PANEL: MONITOR GRAPHS AND TELEMETRY MONITOR BOARD */}
        {activeTab === 'telemetry' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">Live Asset Performance Monitoring</h2>
              <p className="text-xs text-gray-400">Observability metrics tracker checking liquidity constraints, slippage factors, and system node latency variables.</p>
            </div>

            {/* Simulated Live Visual Line Graph Block Container */}
            <div className="bg-[#0f1422] border border-[#1f2b44] p-4 rounded space-y-4">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-gray-300 flex items-center gap-1.5"><TrendingUp size={14} className="text-emerald-400" /> Real-time Asset Route Index Map</span>
                <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" /> Node Network Intact
                </span>
              </div>
              <div className="h-28 bg-[#06090f] rounded border border-[#182236] p-2 flex items-end justify-between font-mono text-[9px] text-gray-600 select-none">
                <div>R3110<div className="h-12 w-4 bg-cyan-950/40 border-t border-cyan-500 mt-1" /></div>
                <div>R3112<div className="h-16 w-4 bg-cyan-950/40 border-t border-cyan-500 mt-1" /></div>
                <div>R3115<div className="h-20 w-4 bg-cyan-950/40 border-t border-cyan-500 mt-1" /></div>
                <div>R3118<div className="h-14 w-4 bg-cyan-950/40 border-t border-cyan-500 mt-1" /></div>
                <div>R3120<div className="h-24 w-4 bg-emerald-950/50 border-t border-emerald-400 mt-1" /></div>
                <div className="text-emerald-400">LIVE VALUE [R3120.02]<div className="h-24 w-4 bg-emerald-500 mt-1" /></div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#0f1422] border border-[#1f2b44] p-4 rounded text-xs space-y-1">
                <span className="text-gray-500 block">Slippage Threshold Vector</span>
                <span className="text-sm font-bold text-white font-mono">0.02% variance</span>
                <span className="text-[10px] text-emerald-400 block pt-1">Optimal Route Execution</span>
              </div>
              <div className="bg-[#0f1422] border border-[#1f2b44] p-4 rounded text-xs space-y-1">
                <span className="text-gray-500 block">Direct Pipeline Match Latency</span>
                <span className="text-sm font-bold text-white font-mono">11 milliseconds</span>
                <span className="text-[10px] text-emerald-400 block pt-1">JSE Dedicated Connection</span>
              </div>
              <div className="bg-[#0f1422] border border-[#1f2b44] p-4 rounded text-xs space-y-1">
                <span className="text-gray-500 block">Total Capacity Loaded</span>
                <span className="text-sm font-bold text-amber-400 font-mono">R 10,000,000 Cap</span>
                <span className="text-[10px] text-gray-500 block pt-1">Corporate Mandate Allocation</span>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}