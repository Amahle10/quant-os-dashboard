import React, { useState, useEffect } from 'react';
import { 
  Terminal, Activity, FileCode, History, BarChart2, 
  Play, ShieldAlert, Layers, Database, Cpu, 
  CheckCircle, Sliders, AlertTriangle, GitPullRequest
} from 'lucide-react';

export default function EnterpriseAPLMPlatform() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [activePipelines, setActivePipelines] = useState([
    { id: "inv-inst-01", name: "Naspers Alpha Pipeline", status: "Running", jira: "FIN-RISK-402", allocation: "R 500,000", health: "Optimal" },
    { id: "inv-inst-02", name: "ZAR/USD Mean Reversion", status: "Running", jira: "FIN-FX-109", allocation: "R 250,000", health: "Warning" }
  ]);
  
  return (
    <div className="min-h-screen bg-[#0a0e14] text-[#b4becc] font-mono flex">
      {/* SIDEBAR */}
      <aside className="w-64 bg-[#111622] border-r border-[#263147] flex flex-col justify-between">
        <div>
          <div className="p-4 border-b border-[#263147] flex items-center space-x-3 text-cyan-400">
            <Cpu size={22} className="animate-pulse" />
            <span className="font-bold tracking-widest text-xs">QUANT_APLM v2.0</span>
          </div>
          <nav className="p-4 space-y-1">
            <button 
              onClick={() => setCurrentPage('dashboard')}
              className={`w-full flex items-center space-x-3 px-3 py-2 text-xs rounded transition-all ${currentPage === 'dashboard' ? 'bg-[#1b2438] text-white border-l-2 border-cyan-400' : 'hover:bg-[#161f30] text-gray-400'}`}
            >
              <Activity size={16} />
              <span>Telemetry Cluster</span>
            </button>
            <button 
              onClick={() => setCurrentPage('cleaning')}
              className={`w-full flex items-center space-x-3 px-3 py-2 text-xs rounded transition-all ${currentPage === 'cleaning' ? 'bg-[#1b2438] text-white border-l-2 border-cyan-400' : 'hover:bg-[#161f30] text-gray-400'}`}
            >
              <Sliders size={16} />
              <span>Data Cleaning & ABI</span>
            </button>
            <button 
              onClick={() => setCurrentPage('deploy')}
              className={`w-full flex items-center space-x-3 px-3 py-2 text-xs rounded transition-all ${currentPage === 'deploy' ? 'bg-[#1b2438] text-white border-l-2 border-cyan-400' : 'hover:bg-[#161f30] text-gray-400'}`}
            >
              <FileCode size={16} />
              <span>Provision Instance</span>
            </button>
            <button 
              onClick={() => setCurrentPage('audit')}
              className={`w-full flex items-center space-x-3 px-3 py-2 text-xs rounded transition-all ${currentPage === 'audit' ? 'bg-[#1b2438] text-white border-l-2 border-cyan-400' : 'hover:bg-[#161f30] text-gray-400'}`}
            >
              <History size={16} />
              <span>Immutable Ledger</span>
            </button>
          </nav>
        </div>
        <div className="p-4 bg-[#0a0e14] border-t border-[#263147] text-[10px] text-gray-500 space-y-1">
          <div>Node Zone: <span className="text-cyan-400 font-bold">af-south-1a</span></div>
          <div>Secured Token: <span className="text-emerald-500">Active Session</span></div>
        </div>
      </aside>

      {/* CORE FRAMEWORK */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-12 bg-[#111622] border-b border-[#263147] flex items-center justify-between px-6 text-xs">
          <div className="flex items-center space-x-4">
            <span className="bg-amber-950 text-amber-400 px-2 py-0.5 rounded text-[10px] border border-amber-800">ROLE: Enterprise Quant Operator</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-500">
            <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping" />
            <span>Node Cluster Synchronized</span>
          </div>
        </header>

        <div className="p-6 overflow-y-auto flex-1">
          {currentPage === 'dashboard' && <TelemetryClusterView pipelines={activePipelines} />}
          {currentPage === 'cleaning' && <DataCleaningView />}
          {currentPage === 'deploy' && <ProvisionInstanceView onDeploy={(newPipeline) => setActivePipelines([...activePipelines, newPipeline])} />}
          {currentPage === 'audit' && <ImmutableLedgerView />}
        </div>
      </main>
    </div>
  );
}

/* ==========================================
   SUB-PAGE A: TELEMETRY CLUSTER (DATADOG VIEW)
   ========================================== */
function TelemetryClusterView({ pipelines }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-bold text-white">Active Asset Pipeline Cluster</h2>
        <p className="text-xs text-gray-400">Real-time status of running algorithmic investment instances.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {pipelines.map((p, i) => (
          <div key={i} className="bg-[#111622] border border-[#263147] p-4 rounded space-y-3 relative">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono text-cyan-400 block">{p.id}</span>
                <h3 className="text-sm font-bold text-white">{p.name}</h3>
              </div>
              <span className={`text-[9px] font-bold px-2 py-0.5 rounded border ${p.health === 'Optimal' ? 'bg-emerald-950 text-emerald-400 border-emerald-800' : 'bg-amber-950 text-amber-400 border-amber-800'}`}>
                {p.health}
              </span>
            </div>
            <div className="bg-[#0a0e14] p-2 rounded border border-[#232d3f] text-[11px] space-y-1">
              <div className="flex justify-between"><span className="text-gray-500">Jira Ticket:</span> <span className="text-gray-300 font-bold">{p.jira}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Committed Load:</span> <span className="text-gray-300">{p.allocation}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Status Vector:</span> <span className="text-emerald-400">{p.status}</span></div>
            </div>
            <div className="h-10 bg-[#0a0e14] rounded border border-[#232d3f] overflow-hidden flex items-end p-1">
              {/* Micro graph simulation */}
              {Array.from({ length: 24 }).map((_, idx) => (
                <div key={idx} className="flex-1 bg-cyan-950 border-t border-cyan-400 mx-[0.5px]" style={{ height: `${Math.floor(Math.random() * 80) + 20}%` }} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==========================================
   SUB-PAGE B: DATA CLEANING & ABI LAYERING
   ========================================== */
function DataCleaningView() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-bold text-white">Data Ingestion, Normalization & Cleaning Engine</h2>
        <p className="text-xs text-gray-400">Extract unstructured raw feeds into safe datasets prior to provisioning execution pipelines.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-[#111622] border border-[#263147] p-4 rounded space-y-4 lg:col-span-1">
          <h3 className="text-xs font-bold text-gray-200 uppercase tracking-wider flex items-center gap-2"><Database size={14} className="text-cyan-400" /> Ingestion Layer Config</h3>
          <div>
            <label className="block text-[10px] text-gray-400 mb-1">Active Raw Ingestion Source</label>
            <select className="w-full bg-[#0a0e14] border border-[#263147] rounded p-2 text-xs text-gray-300 focus:outline-none">
              <option>JSE SENS Feed (Real-time Unstructured Strings)</option>
              <option>Reuters Financial Framework API</option>
              <option>StatSA Consumer Inflation Index Matrices</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="block text-[10px] text-gray-400">Enabled Data Sanitizers (ABI Pipeline)</label>
            {[
              { id: "c1", label: "Z-Score Outlier Elimination Engine", checked: true },
              { id: "c2", label: "Forward-Fill Null Value Extrapolator", checked: true },
              { id: "c3", label: "NLP Text Sentiment Weight Normalizer", checked: false }
            ].map((c, i) => (
              <label key={i} className="flex items-center space-x-3 text-xs text-gray-300 bg-[#0a0e14] p-2 rounded border border-[#232d3f] cursor-pointer">
                <input type="checkbox" defaultChecked={c.checked} className="accent-cyan-500" />
                <span>{c.label}</span>
              </label>
            ))}
          </div>
          <button className="w-full bg-[#1b2438] hover:bg-[#222e47] text-cyan-400 border border-cyan-800 font-bold py-2 px-4 rounded text-xs transition-colors">
            Run Dry-Run Vector Verification
          </button>
        </div>

        <div className="bg-[#111622] border border-[#263147] p-4 rounded lg:col-span-2 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xs font-bold text-gray-200 flex items-center gap-2"><Layers size={14} className="text-emerald-400" /> Sanitized Model Preview Output</h3>
              <span className="text-[10px] text-gray-500">Output Hash: 0x992fa...11ee</span>
            </div>
            <div className="h-44 bg-[#0a0e14] rounded border border-[#263147] p-2 font-mono text-[10px] text-emerald-400 overflow-y-auto space-y-1">
              <div>[CLEANER_SYS] 16:50:01 Ingesting string payload from stream target 'JSE:SENS'...</div>
              <div>[CLEANER_SYS] 16:50:01 FOUND: 1 NaN instance in Volume Array. Applied Forward-Fill correction.</div>
              <div>[ABI_MODEL]   16:50:02 Normalizing text inputs. Computed Sentiment vector mapping index: +0.742</div>
              <div>[CLEANER_SYS] 16:50:02 Matrix dimensions confirmed [3, 240]. Dataset marked safe for engine routing.</div>
            </div>
          </div>
          <div className="mt-4 p-3 bg-cyan-950/40 rounded border border-cyan-900 text-[11px] text-cyan-400">
            <strong>Pipeline Note:</strong> Saving this data layout setup creates a standard telemetry snapshot configuration file. Your algorithmic strategies can target this custom profile layout securely.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   SUB-PAGE C: PROVISION INSTANCE (AWS / MANIFEST BUILDER)
   ========================================== */
function ProvisionInstanceView({ onDeploy }) {
  const [pipelineName, setPipelineName] = useState('');
  const [jiraTicket, setJiraTicket] = useState('');
  const [allocation, setAllocation] = useState('R 100,000');
  const [thesis, setThesis] = useState('');
  const [code, setCode] = useState(
`// QUANT_OS Auto-Generated Operational Target
function evaluateExecution(marketData) {
    if (marketData.cleanedSentiment > 0.70) {
        return { action: "BUY", targetWeight: 0.10 };
    }
    return null;
}`
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!pipelineName || !jiraTicket || !thesis) {
      alert("CRITICAL REQUIREMENT ERROR: Infrastructure manifests require explicit Pipeline Identity, valid Jira Reference, and Written Research Analysis Framework.");
      return;
    }
    
    const manifestId = `inv-inst-za-${Math.floor(Math.random() * 9000) + 1000}`;
    onDeploy({
      id: manifestId,
      name: pipelineName,
      status: "Running",
      jira: jiraTicket,
      allocation: allocation,
      health: "Optimal"
    });

    alert(`MANIFEST GENERATED SUCCESSFULLY:\nProvisioned ${manifestId} down to live execution cluster. Asset logic initialized.`);
    setPipelineName('');
    setJiraTicket('');
    setThesis('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-bold text-white">Deploy Asset Instance Pipeline Manifest</h2>
        <p className="text-xs text-gray-400">Equivalent to deploying an AWS EC2 instance. This maps research, ticketing data, and code logic into a unified structural order block.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-[#111622] border border-[#263147] rounded overflow-hidden">
            <div className="bg-[#171e2e] px-4 py-2 flex justify-between items-center border-b border-[#263147]">
              <span className="text-xs font-bold text-gray-300 flex items-center gap-2"><FileCode size={14} className="text-cyan-400" /> manifest_execution_logic.js</span>
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full h-64 bg-[#0a0e14] p-4 text-xs text-emerald-400 font-mono focus:outline-none resize-none leading-relaxed"
              spellCheck="false"
            />
          </div>

          <div className="bg-[#111622] border border-[#263147] p-4 rounded space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2"><GitPullRequest size={14} className="text-purple-400" /> Corporate Rationale & Research Documentation</h3>
            <div>
              <label className="block text-[10px] text-gray-400 mb-1">Exhaustive Risk Thesis Framework</label>
              <textarea 
                value={thesis}
                onChange={(e) => setThesis(e.target.value)}
                placeholder="Detail core calculations, fair value analysis matrix, macro risk dependencies, and findings validating this transaction allocation..."
                className="w-full h-24 bg-[#0a0e14] border border-[#263147] rounded p-2 text-xs text-gray-300 focus:outline-none focus:border-cyan-500 font-sans"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-[#111622] border border-[#263147] p-4 rounded space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2"><ShieldAlert size={14} className="text-amber-500" /> Infrastructure Scope</h3>
            
            <div>
              <label className="block text-[10px] text-gray-400 mb-1">Pipeline Instance Core Name</label>
              <input 
                type="text" 
                value={pipelineName}
                onChange={(e) => setPipelineName(e.target.value)}
                placeholder="e.g., JSE-Breakout-Arbitrage"
                className="w-full bg-[#0a0e14] border border-[#263147] rounded p-2 text-xs text-gray-300 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-[10px] text-gray-400 mb-1">Enterprise JIRA Ticket Association ID</label>
              <input 
                type="text" 
                value={jiraTicket}
                onChange={(e) => setJiraTicket(e.target.value)}
                placeholder="e.g., FIN-RISK-402"
                className="w-full bg-[#0a0e14] border border-[#263147] rounded p-2 text-xs text-gray-300 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-[10px] text-gray-400 mb-1">Maximum Capital Drawdown Limit (Load Capacity)</label>
              <select 
                value={allocation}
                onChange={(e) => setAllocation(e.target.value)}
                className="w-full bg-[#0a0e14] border border-[#263147] rounded p-2 text-xs text-gray-300 focus:outline-none"
              >
                <option value="R 100,000">R 100,000 max cluster risk weight</option>
                <option value="R 250,000">R 250,000 max cluster risk weight</option>
                <option value="R 500,000">R 500,000 max cluster risk weight</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-cyan-600 hover:bg-cyan-500 text-black font-bold py-2.5 px-4 rounded text-xs transition-colors flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Play size={12} fill="currentColor" />
              <span>LAUNCH PROVISIONING ACTION</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

/* ==========================================
   SUB-PAGE D: IMMUTABLE LEDGER
   ========================================== */
function ImmutableLedgerView() {
  const auditLogs = [
    { id: "LOG-992A", ticket: "FIN-RISK-402", action: "INSTANCE_PROVISIONED", operator: "usr-amahle-883", text: "Successfully injected asset container inv-inst-01. Verification code signature logged." },
    { id: "LOG-991B", ticket: "SYSTEM_MONITOR", action: "ANOMALY_ALARM_AUTO_TRIP", operator: "daemon-risk-00", text: "Telemetry watcher detected input latency spike on JSE data router. Auto-throttled strategy throughput limits safely." }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-bold text-white">Sovereign Compliance Vault Logs</h2>
        <p className="text-xs text-gray-400">Cryptographically locked system audit events tracking live operational assets.</p>
      </div>

      <div className="space-y-3">
        {auditLogs.map((log, i) => (
          <div key={i} className="bg-[#111622] border border-[#263147] p-4 rounded text-xs space-y-2">
            <div className="flex justify-between items-center border-b border-[#263147] pb-2 text-[10px]">
              <div className="flex items-center space-x-2">
                <span className="text-cyan-400 font-bold bg-[#0a0e14] px-2 py-0.5 rounded border border-[#232d3f]">{log.action}</span>
                <span className="text-gray-500">Track: {log.id}</span>
              </div>
              <span className="text-gray-500">Ref Ticket: <strong className="text-gray-400 font-mono">{log.ticket}</strong></span>
            </div>
            <p className="text-gray-300 font-sans"><strong className="text-gray-500 font-mono text-xs">Trace Summary:</strong> {log.text}</p>
            <div className="text-[10px] text-gray-500">Verified Operator Signature ID: <span className="text-amber-500">{log.operator}</span></div>
          </div>
        ))}
      </div>
    </div>
  );
}