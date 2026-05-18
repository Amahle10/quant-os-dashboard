import React, { useState } from 'react';
import { 
  Users, Server, Database, Activity, Play, CheckCircle2, 
  Code, FileText, Network, ShieldAlert, Cpu, Layers, 
  Search, Sliders, FileSpreadsheet, Send, HelpCircle, FileCheck
} from 'lucide-react';

export default function App() {
  const [activeService, setActiveService] = useState('orgs');
  
  // Shared Infrastructure State Management
  const [liveInstances, setLiveInstances] = useState([
    { id: "ib-node-771", desk: "ZAR-Equities-Desk", asset: "Naspers Spot", limit: "R 10,000,000", status: "Active" },
    { id: "ib-node-842", desk: "ZAR-Equities-Desk", asset: "Capitec Bond", limit: "R 5,000,000", status: "Active" }
  ]);

  return (
    <div className="min-h-screen bg-[#090d16] text-[#b2bfd2] font-mono flex">
      {/* GLOBAL SOVEREIGN FINANCIAL CLOUD NAVIGATION */}
      <aside className="w-68 bg-[#101524] border-r border-[#202c46] flex flex-col justify-between select-none">
        <div>
          <div className="p-4 border-b border-[#202c46] flex items-center space-x-3 text-cyan-400 bg-[#0c101c]">
            <Cpu size={22} className="animate-pulse" />
            <span className="font-bold tracking-widest text-xs">SOVEREIGN_IB_OS v3.0</span>
          </div>
          
          <div className="p-3 text-[10px] text-gray-500 uppercase tracking-wider font-sans">Identity & Governance</div>
          <nav className="px-2 space-y-1">
            <button 
              onClick={() => setActiveService('orgs')}
              className={`w-full flex items-center space-x-3 px-3 py-2 text-xs rounded transition-all ${activeService === 'orgs' ? 'bg-[#1c2742] text-white border-l-2 border-cyan-400' : 'hover:bg-[#141b2d] text-gray-400'}`}
            >
              <Users size={15} />
              <span>FinOrg (IAM / Units)</span>
            </button>
          </nav>

          <div className="p-3 text-[10px] text-gray-500 uppercase tracking-wider font-sans">Research & Discovery</div>
          <nav className="px-2 space-y-1">
            <button 
              onClick={() => setActiveService('sens')}
              className={`w-full flex items-center space-x-3 px-3 py-2 text-xs rounded transition-all ${activeService === 'sens' ? 'bg-[#1c2742] text-white border-l-2 border-cyan-400' : 'hover:bg-[#141b2d] text-gray-400'}`}
            >
              <Search size={15} />
              <span>FinSENS Ingestion Hub</span>
            </button>
            <button 
              onClick={() => setActiveService('research')}
              className={`w-full flex items-center space-x-3 px-3 py-2 text-xs rounded transition-all ${activeService === 'research' ? 'bg-[#1c2742] text-white border-l-2 border-cyan-400' : 'hover:bg-[#141b2d] text-gray-400'}`}
            >
              <FileSpreadsheet size={15} />
              <span>FinResearch Workspace</span>
            </button>
          </nav>

          <div className="p-3 text-[10px] text-gray-500 uppercase tracking-wider font-sans">Analytics & Execution</div>
          <nav className="px-2 space-y-1">
            <button 
              onClick={() => setActiveService('dataengine')}
              className={`w-full flex items-center space-x-3 px-3 py-2 text-xs rounded transition-all ${activeService === 'dataengine' ? 'bg-[#1c2742] text-white border-l-2 border-cyan-400' : 'hover:bg-[#141b2d] text-gray-400'}`}
            >
              <Database size={15} />
              <span>FinCore DataEngine</span>
            </button>
            <button 
              onClick={() => setActiveService('algostudio')}
              className={`w-full flex items-center space-x-3 px-3 py-2 text-xs rounded transition-all ${activeService === 'algostudio' ? 'bg-[#1c2742] text-white border-l-2 border-cyan-400' : 'hover:bg-[#141b2d] text-gray-400'}`}
            >
              <Sliders size={15} />
              <span>FinAlgo Studio</span>
            </button>
            <button 
              onClick={() => setActiveService('provisioner')}
              className={`w-full flex items-center space-x-3 px-3 py-2 text-xs rounded transition-all ${activeService === 'provisioner' ? 'bg-[#1c2742] text-white border-l-2 border-cyan-400' : 'hover:bg-[#141b2d] text-gray-400'}`}
            >
              <Server size={15} />
              <span>FinCompute Provisioner</span>
            </button>
          </nav>

          <div className="p-3 text-[10px] text-gray-500 uppercase tracking-wider font-sans">Observability & Compliance</div>
          <nav className="px-2 space-y-1">
            <button 
              onClick={() => setActiveService('telemetry')}
              className={`w-full flex items-center space-x-3 px-3 py-2 text-xs rounded transition-all ${activeService === 'telemetry' ? 'bg-[#1c2742] text-white border-l-2 border-cyan-400' : 'hover:bg-[#141b2d] text-gray-400'}`}
            >
              <Activity size={15} />
              <span>FinTelemetry Plane</span>
            </button>
          </nav>
        </div>

        <div className="p-4 bg-[#090d16] border-t border-[#202c46] text-[10px] space-y-1 text-gray-500">
          <div>Root Account: <span className="text-amber-500">Standard-Bank-Group-ZA</span></div>
          <div>API Firewall: <span className="text-emerald-400">Enforced</span></div>
        </div>
      </aside>

      {/* SERVICE WORKSPACE */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-12 bg-[#101524] border-b border-[#202c46] flex items-center justify-between px-6 text-xs">
          <div className="flex items-center space-x-3">
            <span className="text-gray-400">Current Cloud Service:</span>
            <span className="bg-[#1c2742] text-cyan-400 px-2.5 py-0.5 rounded font-bold uppercase tracking-wider text-[10px] border border-[#2d3d66]">
              {activeService === 'orgs' && 'FinOrg // IAM'}
              {activeService === 'sens' && 'FinSENS // Scraper'}
              {activeService === 'research' && 'FinResearch // Workspace'}
              {activeService === 'dataengine' && 'FinCore // DataEngine'}
              {activeService === 'algostudio' && 'FinAlgo // Studio'}
              {activeService === 'provisioner' && 'FinCompute // Provisioner'}
              {activeService === 'telemetry' && 'FinTelemetry // Monitor'}
            </span>
          </div>
          <div className="text-[11px] text-gray-400">Region: <span className="text-white font-bold">af-south-1 (Johannesburg)</span></div>
        </header>

        {/* COMPONENT ROUTER */}
        <div className="p-6 overflow-y-auto flex-1 bg-[#090d16]">
          {activeService === 'orgs' && <ServiceFinOrg />}
          {activeService === 'sens' && <ServiceFinSENS />}
          {activeService === 'research' && <ServiceFinResearch />}
          {activeService === 'dataengine' && <ServiceDataEngine />}
          {activeService === 'algostudio' && <ServiceFinAlgoStudio />}
          {activeService === 'telemetry' && <ServiceTelemetry liveInstances={liveInstances} />}
          {activeService === 'provisioner' && (
            <ServiceProvisioner 
              onNewDeploy={(manifest) => setLiveInstances([...liveInstances, manifest])} 
            />
          )}
        </div>
      </main>
    </div>
  );
}

/* =========================================================================
   SERVICE 1: FINORG (ORGANIZATIONS / IAM CONTROL PANEL)
   ========================================================================= */
function ServiceFinOrg() {
  const desks = [
    { name: "ZA Equities Arbitrage Desk", rootArn: "arn:ib:org-01:desk-arbitrage-jhb", allocatedQuota: "R 50,000,000", structuralMfa: "Enforced" },
    { name: "Sub-Saharan Infrastructure M&A", rootArn: "arn:ib:org-01:desk-ma-ssa", allocatedQuota: "R 250,000,000", structuralMfa: "Enforced" },
    { name: "Sovereign Debt Capital Markets", rootArn: "arn:ib:org-01:desk-dcm-gov", allocatedQuota: "R 500,000,000", structuralMfa: "Enforced" }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Network size={18} className="text-cyan-400" /> FinOrg Governance & Organizational Topology
        </h2>
        <p className="text-xs text-gray-400">Consolidated account hierarchies mapping distinct enterprise corporate banking trading entities to policy rules and compliance limits.</p>
      </div>

      <div className="bg-[#101524] border border-[#202c46] rounded overflow-hidden">
        <div className="p-3 bg-[#171f33] border-b border-[#202c46] flex items-center text-xs font-bold text-white">
          Active Organizational Sub-Units (Desks)
        </div>
        <div className="divide-y divide-[#202c46]">
          {desks.map((d, i) => (
            <div key={i} className="p-4 hover:bg-[#141b2d] flex flex-col md:flex-row md:justify-between md:items-center gap-3 text-xs">
              <div className="space-y-1">
                <div className="font-bold text-white flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-cyan-400" /> {d.name}
                </div>
                <div className="text-[10px] text-gray-500 font-mono">{d.rootArn}</div>
              </div>
              <div className="flex items-center space-x-6 text-[11px]">
                <div><span className="text-gray-500">Risk Allocation Capital:</span> <span className="text-gray-300 font-bold">{d.allocatedQuota}</span></div>
                <div><span className="text-gray-500">Guardrails:</span> <span className="text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-900 text-[10px]">{d.structuralMfa}</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   SERVICE 2: FINSENS INGESTION HUB (NEWS SCRAIPING & NLP PARSING)
   ========================================================================= */
function ServiceFinSENS() {
  const feeds = [
    { time: "14:22:10", company: "MTN Group Ltd", code: "MTN", event: "Reviewed Interim Financial Results", impact: "High", sentiment: "Bullish" },
    { time: "13:05:44", company: "Sasol Limited", code: "SOL", event: "Production and Sales Metrics Update", impact: "Medium", sentiment: "Neutral" },
    { time: "11:12:01", company: "Sibanye Stillwater", code: "SSW", event: "Section 189 Restructuring Capital Review", impact: "High", sentiment: "Bearish" }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Search size={18} className="text-amber-400" /> FinSENS Market Feed Scraper
        </h2>
        <p className="text-xs text-gray-400">Continuous raw text ingest pulling data feeds directly from regional matching systems. Implements real-time structural analysis metrics.</p>
      </div>

      <div className="bg-[#101524] border border-[#202c46] rounded overflow-hidden">
        <div className="p-3 bg-[#171f33] border-b border-[#202c46] flex justify-between items-center text-xs font-bold text-white">
          <span>Live Ingestion Log Matrix</span>
          <span className="text-[10px] text-emerald-400 font-normal flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" /> Connection Stable
          </span>
        </div>
        <div className="divide-y divide-[#202c46]">
          {feeds.map((f, i) => (
            <div key={i} className="p-4 hover:bg-[#141b2d] grid grid-cols-1 md:grid-cols-4 gap-2 text-xs font-mono">
              <div className="flex items-center space-x-3">
                <span className="text-gray-500">[{f.time}]</span>
                <span className="text-cyan-400 font-bold bg-[#142238] px-1.5 py-0.5 rounded text-[11px]">{f.code}</span>
              </div>
              <div className="md:col-span-2 space-y-0.5">
                <div className="text-white font-medium">{f.company}</div>
                <div className="text-gray-400 text-[11px]">{f.event}</div>
              </div>
              <div className="flex items-center justify-end space-x-4">
                <span className={`text-[10px] px-2 py-0.5 rounded border ${
                  f.sentiment === 'Bullish' ? 'text-emerald-400 bg-emerald-950/40 border-emerald-900' :
                  f.sentiment === 'Bearish' ? 'text-rose-400 bg-rose-950/40 border-rose-900' : 'text-gray-400 bg-gray-900 border-gray-700'
                }`}>{f.sentiment}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   SERVICE 3: FINRESEARCH WORKSPACE (RESEARCH METHOD ENGINE & DOCUMENTATION)
   ========================================================================= */
function ServiceFinResearch() {
  const [docContent, setDocContent] = useState(
`# RESEARCH THESIS: ZAR METALS OVERWEIGHT POSITIONING
## Author: Structural Analyst Sub-Unit
## Risk Matrix Index Evaluation

1. MACRO UNDERPINNINGS
The central bank's stance regarding liquidity injection cycles implies structural stabilization over mid-tier mineral assets. 

2. CASH FLOW COEFFICIENTS
Evaluating forward discounted yields suggests intrinsic variance divergence approaching the 14% bounds. Recommend deployment across infrastructure node blocks via custom parameters.`
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <FileSpreadsheet size={18} className="text-blue-400" /> FinResearch Sovereign Asset Workspace
        </h2>
        <p className="text-xs text-gray-400">Integrated structural notation canvas. Links quantitative findings directly to downstream provisioning infrastructure variables.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[#101524] border border-[#202c46] rounded flex flex-col">
          <div className="bg-[#151c30] px-4 py-2 flex justify-between items-center border-b border-[#202c46] text-xs">
            <span className="text-gray-300 font-bold flex items-center gap-2"><FileText size={13} className="text-blue-400" /> evaluation_manifest_thesis.md</span>
            <span className="text-[10px] text-emerald-400 flex items-center gap-1"><FileCheck size={12} /> Auto-Saved to Registry</span>
          </div>
          <textarea
            value={docContent}
            onChange={(e) => setDocContent(e.target.value)}
            className="w-full h-96 bg-[#090d16] p-4 text-xs text-gray-300 font-sans focus:outline-none resize-none leading-relaxed border-none"
          />
        </div>

        <div className="space-y-4">
          <div className="bg-[#101524] border border-[#202c46] p-4 rounded space-y-3">
            <h3 className="text-xs font-bold text-white uppercase flex items-center gap-1.5">Asset Reference Triggers</h3>
            <div className="space-y-2">
              {["JSE:ANG (AngloGold)", "SARB.INTR (Repo Rate Node)", "COMEX.GC (Gold Futures)"].map((ticker, idx) => (
                <div key={idx} className="flex justify-between items-center bg-[#090d16] p-2.5 rounded border border-[#202c46] text-xs font-mono">
                  <span className="text-cyan-400 font-bold">{ticker}</span>
                  <span className="text-emerald-400 font-medium">Linked State</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#1a1710] border border-[#44351b] p-4 rounded text-xs space-y-2">
            <h4 className="font-bold text-amber-500 flex items-center gap-1"><ShieldAlert size={14} /> Audit Notice</h4>
            <p className="text-amber-200/70 text-[11px] leading-relaxed">Saving parameters here generates a cryptographic state hash. This hash must be provided to the Pipeline Provisioner before any capital routing can occur.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   SERVICE 4: FINCORE DATAENGINE (INGESTION & CLEANING ARRAYS)
   ========================================================================= */
function ServiceDataEngine() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Database size={18} className="text-purple-400" /> FinCore DataEngine Pipeline Layer
        </h2>
        <p className="text-xs text-gray-400">Ingest real-time raw streams and normalize structure matrices before logic execution. Cleansed pipelines emit secure schemas.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-[#101524] border border-[#202c46] p-4 rounded space-y-4">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Code size={14} className="text-purple-400" /> Data Normalization Array
          </h3>
          <div>
            <label className="block text-[10px] text-gray-500 mb-1">Target Ingestion Router Link</label>
            <select className="w-full bg-[#090d16] border border-[#202c46] rounded p-2 text-xs text-gray-300 focus:outline-none">
              <option>JSE-Live-SENS-Feed-v3 (WebSocket)</option>
              <option>SARB-Interest-Rate-Matrix (REST)</option>
              <option>London-Metal-Exchange-Spot (Fix Protocol)</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="block text-[10px] text-gray-500">Sanitation Transforms (Sequence Chain)</label>
            {["Drop Missing Rows / Forward Fill Value", "Isolate Volatility Flash Spikes (3 Std Dev)", "Parse Raw Text to Structural NLP Vector"].map((task, i) => (
              <div key={i} className="flex items-center space-x-2 bg-[#090d16] p-2 rounded border border-[#1b253b] text-xs">
                <CheckCircle2 size={14} className="text-purple-400" />
                <span className="text-gray-300 text-[11px]">{task}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#101524] border border-[#202c46] p-4 rounded lg:col-span-2 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold text-white mb-3 flex items-center gap-1.5">
              <Layers size={14} className="text-emerald-400" /> Cleaned Dynamic Datasheet Output Stream
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[11px] font-mono border-collapse">
                <thead>
                  <tr className="border-b border-[#202c46] text-gray-500 bg-[#0d1220]">
                    <th className="p-2">Timestamp Cluster</th>
                    <th className="p-2">Asset Node ID</th>
                    <th className="p-2 text-right">Raw Tick</th>
                    <th className="p-2 text-right">Normalized Fair Vector</th>
                    <th className="p-2 text-center">Status Check</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#202c46] text-gray-300">
                  <tr>
                    <td className="p-2 text-gray-500">18:58:22.014</td>
                    <td className="p-2 text-cyan-400">JSE:NPN</td>
                    <td className="p-2 text-right">3120.00</td>
                    <td className="p-2 text-right text-purple-400">3120.02</td>
                    <td className="p-2 text-center"><span className="text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded text-[9px]">CLEAN</span></td>
                  </tr>
                  <tr>
                    <td className="p-2 text-gray-500">18:58:23.501</td>
                    <td className="p-2 text-cyan-400">JSE:CPI</td>
                    <td className="p-2 text-right">[NaN Null]</td>
                    <td className="p-2 text-right text-purple-400">182.40 (F-Fill)</td>
                    <td className="p-2 text-center"><span className="text-amber-400 bg-amber-950 px-2 py-0.5 rounded text-[9px]">RECOVERED</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="p-2.5 bg-[#090d16] border border-[#202c46] rounded text-[10px] text-gray-500 mt-4">
            Emitted Safe Target State Schema SHA256: <span className="text-gray-400">0xfa8823b119a00bde...</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   SERVICE 5: FINALGO STUDIO (ALGORITHM DESIGN & ENVIRONMENT CODE EDITOR)
   ========================================================================= */
function ServiceFinAlgoStudio() {
  const [codeString, setCodeString] = useState(
`// Quantum Execution Block Framework
export async function evaluateOrderVector(marketFrame) {
  const targetSpread = marketFrame.askPrice - marketFrame.bidPrice;
  const standardLimitBounds = 0.05 * marketFrame.movingAverage;

  if (targetSpread > standardLimitBounds) {
    return {
      action: "EXECUTE_CALL_ORDER",
      targetRoutingNode: "JSE_BLOCK_ROUTER",
      executionVolume: 25000
    };
  }
  return { action: "HOLD_ORDER_STATE" };
}`
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Sliders size={18} className="text-fuchsia-400" /> FinAlgo Production Compiler Workspace
        </h2>
        <p className="text-xs text-gray-400">Sandboxed compilation script environment for structuring logic configurations. Outputs execution-safe parameters.</p>
      </div>

      <div className="bg-[#101524] border border-[#202c46] rounded overflow-hidden">
        <div className="bg-[#151c30] px-4 py-2 flex justify-between items-center border-b border-[#202c46] text-xs">
          <span className="font-bold text-gray-300 flex items-center gap-2"><Code size={13} className="text-fuchsia-400" /> matrix_model_strategy.js</span>
          <span className="text-[10px] text-gray-500 font-mono">Sandbox Environment Platform</span>
        </div>
        <textarea
          value={codeString}
          onChange={(e) => setCodeString(e.target.value)}
          className="w-full h-64 bg-[#090d16] p-4 text-xs text-fuchsia-300 font-mono focus:outline-none resize-none leading-relaxed"
        />
        <div className="p-3 bg-[#0d1220] border-t border-[#202c46] flex justify-between items-center">
          <div className="text-[10px] text-gray-500">Interpreter Engine Status: <span className="text-emerald-400 font-bold">Idle / Safe</span></div>
          <button 
            onClick={() => alert("LOGIC MATRIX ANALYSIS COMPLETED:\nNo syntax structural validation faults discovered. Binary manifest packed successfully.")}
            className="bg-fuchsia-700 hover:bg-fuchsia-600 text-white font-bold py-1 px-3 rounded text-[10px] font-sans border-none cursor-pointer transition-all"
          >
            Run Validation Script Checks
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   SERVICE 6: FINCOMPUTE PROVISIONER (TERRAFORM DRIVEN PROVISIONER)
   ========================================================================= */
function ServiceProvisioner({ onNewDeploy }) {
  const [assetName, setAssetName] = useState('');
  const [jiraKey, setJiraKey] = useState('');
  const [deskGroup, setDeskGroup] = useState('arn:ib:org-01:desk-arbitrage-jhb');
  const [riskLimit, setRiskLimit] = useState('R 1,000,000');
  const [thesisPaperwork, setThesisPaperwork] = useState('');

  const executeProvisionAction = (e) => {
    e.preventDefault();
    if(!assetName || !jiraKey || !thesisPaperwork) {
      alert("PROVISIONING EXCELLENCE REFUSED: Manifest fields require structural parameters, explicit Jira validation trackers, and full research thesis data files.");
      return;
    }

    const compiledManifestNodeId = `ib-node-${Math.floor(Math.random() * 900) + 100}`;
    onNewDeploy({
      id: compiledManifestNodeId,
      desk: deskGroup.split(':').pop(),
      asset: assetName,
      limit: riskLimit,
      status: "Active"
    });

    alert(`MANIFEST SYSTEM ACCEPTED:\nProvisioned deployment resource cluster ${compiledManifestNodeId} straight to execution logic pipelines.`);
    setAssetName('');
    setJiraKey('');
    setThesisPaperwork('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Server size={18} className="text-emerald-400" /> FinCompute Pipeline Provisioner
        </h2>
        <p className="text-xs text-gray-400">Deploy live operational asset transaction pipelines through configuration code manifests. Requires unified identity accountability tags.</p>
      </div>

      <form onSubmit={executeProvisionAction} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-[#101524] border border-[#202c46] rounded overflow-hidden">
            <div className="bg-[#151c30] px-4 py-2 flex justify-between items-center border-b border-[#202c46] text-xs">
              <span className="font-bold text-gray-300 flex items-center gap-2"><Code size={13} className="text-cyan-400" /> execution_pipeline_infrastructure.tf</span>
              <span className="text-[10px] text-gray-500">Resource Template Format</span>
            </div>
            <textarea
              readOnly
              value={
`resource "ib_pipeline_instance" "algorithmic_capital_node" {
  provider_zone      = "af-south-1a"
  allocation_capital = "${riskLimit}"
  routing_endpoint   = "JSE_EQUITIES_GATEWAY"
  logic_runtime_hash = "0x88f2ba119ccebc40a2"

  automatic_kill_switch {
    max_intraday_drawdown_percent = 2.5
    stop_loss_limit_zar          = 2950.00
  }
}`}
              className="w-full h-44 bg-[#090d16] p-4 text-xs text-cyan-400 font-mono focus:outline-none resize-none leading-relaxed"
            />
          </div>

          <div className="bg-[#101524] border border-[#202c46] p-4 rounded space-y-3">
            <h3 className="text-xs font-bold text-white uppercase flex items-center gap-1.5">
              <FileText size={14} className="text-amber-500" /> Integrated Strategic Research Rationale & Audit Trail
            </h3>
            <div>
              <label className="block text-[10px] text-gray-500 mb-1">M&A / Quantitative Asset Underpinning Framework Documentation</label>
              <textarea
                value={thesisPaperwork}
                onChange={(e) => setThesisPaperwork(e.target.value)}
                placeholder="Paste structural valuation data, legal findings compliance reports, discount cash flow evaluations, or news factor catalysts justifying the capital deployment configuration vector..."
                className="w-full h-24 bg-[#090d16] border border-[#202c46] rounded p-2 text-xs text-gray-300 focus:outline-none focus:border-cyan-500 font-sans"
              />
            </div>
          </div>
        </div>

        <div className="bg-[#101524] border border-[#202c46] p-4 rounded h-fit space-y-4">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <ShieldAlert size={14} className="text-amber-500" /> Infrastructure Scope Settings
          </h3>
          
          <div>
            <label className="block text-[10px] text-gray-500 mb-1">Target Identity Desk Unit</label>
            <select 
              value={deskGroup} 
              onChange={(e) => setDeskGroup(e.target.value)}
              className="w-full bg-[#090d16] border border-[#202c46] rounded p-2 text-xs text-gray-300 focus:outline-none"
            >
              <option value="arn:ib:org-01:desk-arbitrage-jhb">Johannesburg Arbitrage Desk</option>
              <option value="arn:ib:org-01:desk-ma-ssa">Sub-Saharan M&A Unit</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] text-gray-500 mb-1">Target Underlying Asset Ticker</label>
            <input 
              type="text"
              value={assetName}
              onChange={(e) => setAssetName(e.target.value)}
              placeholder="e.g., JSE:NPN"
              className="w-full bg-[#090d16] border border-[#202c46] rounded p-2 text-xs text-gray-300 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="block text-[10px] text-gray-500 mb-1">Enterprise JIRA Ticket Association ID</label>
            <input 
              type="text"
              value={jiraKey}
              onChange={(e) => setJiraKey(e.target.value)}
              placeholder="e.g., FIN-MA-2026-904"
              className="w-full bg-[#090d16] border border-[#202c46] rounded p-2 text-xs text-gray-300 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="block text-[10px] text-gray-500 mb-1">Maximum Hard Provision Limit Quota</label>
            <select 
              value={riskLimit} 
              onChange={(e) => setRiskLimit(e.target.value)}
              className="w-full bg-[#090d16] border border-[#202c46] rounded p-2 text-xs text-gray-300 focus:outline-none"
            >
              <option value="R 1,000,000">R 1,000,000 max load</option>
              <option value="R 5,000,000">R 5,000,000 max load</option>
              <option value="R 10,000,000">R 10,000,000 max load</option>
            </select>
          </div>

          <button 
            type="submit"
            className="w-full bg-cyan-600 hover:bg-cyan-500 text-black font-bold py-2.5 px-4 rounded text-xs transition-all flex items-center justify-center space-x-2 cursor-pointer border-none font-mono"
          >
            <Play size={13} fill="currentColor" />
            <span>PROVISION INFRASTRUCTURE LIVE</span>
          </button>
        </div>
      </form>
    </div>
  );
}

/* =========================================================================
   SERVICE 7: FINTELEMETRY PLANE (DATADOG MONITOR CORE)
   ========================================================================= */
function ServiceTelemetry({ liveInstances }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Activity size={18} className="text-rose-500" /> FinTelemetry Observability Cluster
        </h2>
        <p className="text-xs text-gray-400">Real-time state verification, operational latency vectors, and capital allocation pipeline health tracking graphs.</p>
      </div>

      <div className="bg-[#101524] border border-[#202c46] rounded overflow-hidden">
        <div className="p-3 bg-[#171f33] border-b border-[#202c46] flex items-center text-xs font-bold text-white">
          Active Live Capital Compute Instances
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono border-collapse">
            <thead>
              <tr className="border-b border-[#202c46] text-gray-500 bg-[#0d1220]">
                <th className="p-3">Instance Resource ID</th>
                <th className="p-3">Origin Unit Desk</th>
                <th className="p-3">Target Market Node</th>
                <th className="p-3">Provision Capacity</th>
                <th className="p-3">Execution Telemetry</th>
                <th className="p-3 text-right">Operational Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#202c46] text-gray-300">
              {liveInstances.map((inst, i) => (
                <tr key={i} className="hover:bg-[#141b2d]/50">
                  <td className="p-3 text-cyan-400 font-bold">{inst.id}</td>
                  <td className="p-3 text-gray-400">{inst.desk}</td>
                  <td className="p-3 text-white font-medium">{inst.asset}</td>
                  <td className="p-3 text-gray-300">{inst.limit}</td>
                  <td className="p-3">
                    <div className="flex items-center space-x-2 text-[10px]">
                      <span className="text-emerald-400">Latency: 11ms</span>
                      <span className="text-gray-600">|</span>
                      <span className="text-purple-400">Slippage: 0.02%</span>
                    </div>
                  </td>
                  <td className="p-3 text-right">
                    <span className="bg-emerald-950 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-900">
                      {inst.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}