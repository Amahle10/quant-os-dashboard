import React, { useState, useEffect } from 'react';
import { 
  Terminal, 
  Activity, 
  FileCode, 
  History, 
  BarChart2, 
  Play, 
  ShieldAlert, 
  Layers, 
  Database, 
  Search, 
  Cpu, 
  Globe 
} from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [activeTradedPipelines, setActiveTradedPipelines] = useState(3);
  
  return (
    <div className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-mono flex">
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-64 bg-[#161b22] border-r border-[#30363d] flex flex-col justify-between">
        <div>
          <div className="p-4 border-b border-[#30363d] flex items-center space-x-3 text-emerald-400">
            <Cpu size={24} />
            <span className="font-bold tracking-wider text-sm">QUANT_OS v1.0</span>
          </div>
          <nav className="p-4 space-y-1">
            <button 
              onClick={() => setCurrentPage('dashboard')}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded text-sm transition-colors ${currentPage === 'dashboard' ? 'bg-[#21262d] text-white border-l-2 border-emerald-500' : 'hover:bg-[#21262d] text-gray-400'}`}
            >
              <Activity size={18} />
              <span>Metrics Cluster</span>
            </button>
            <button 
              onClick={() => setCurrentPage('deploy')}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded text-sm transition-colors ${currentPage === 'deploy' ? 'bg-[#21262d] text-white border-l-2 border-emerald-500' : 'hover:bg-[#21262d] text-gray-400'}`}
            >
              <FileCode size={18} />
              <span>Strategy IDE</span>
            </button>
            <button 
              onClick={() => setCurrentPage('analytics')}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded text-sm transition-colors ${currentPage === 'analytics' ? 'bg-[#21262d] text-white border-l-2 border-emerald-500' : 'hover:bg-[#21262d] text-gray-400'}`}
            >
              <BarChart2 size={18} />
              <span>Pipeline Telemetry</span>
            </button>
            <button 
              onClick={() => setCurrentPage('audit')}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded text-sm transition-colors ${currentPage === 'audit' ? 'bg-[#21262d] text-white border-l-2 border-emerald-500' : 'hover:bg-[#21262d] text-gray-400'}`}
            >
              <History size={18} />
              <span>Immutable Ledger</span>
            </button>
          </nav>
        </div>
        
        <div className="p-4 border-t border-[#30363d] bg-[#0d1117] text-xs space-y-1 text-gray-500">
          <div>Environment: <span className="text-amber-500 font-semibold">Production-ZA</span></div>
          <div>API Status: <span className="text-emerald-500">Connected</span></div>
        </div>
      </aside>

      {/* MAIN CONTENT WORKSPACE */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#0d1117]">
        {/* TOP STATUS BAR */}
        <header className="h-14 bg-[#161b22] border-b border-[#30363d] flex items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <span className="text-xs uppercase bg-[#21262d] px-2 py-1 rounded text-gray-400 border border-[#30363d]">AWS-Region: af-south-1</span>
            <span className="text-xs text-gray-400">Active Node Executions: <span className="text-emerald-400">{activeTradedPipelines}</span></span>
          </div>
          <div className="flex items-center space-x-2 text-xs text-gray-400">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>Telemetry polling dynamic (1s refresh)</span>
          </div>
        </header>

        {/* DYNAMIC PAGE INJECTION */}
        <div className="p-6 overflow-y-auto flex-1">
          {currentPage === 'dashboard' && <MetricsDashboardPage />}
          {currentPage === 'deploy' && <StrategyIDEDeployPage onDeploy={() => setActiveTradedPipelines(prev => prev + 1)} />}
          {currentPage === 'analytics' && <PipelineTelemetryPage />}
          {currentPage === 'audit' && <ImmutableLedgerPage />}
        </div>
      </main>
    </div>
  );
}

/* ==========================================
   PAGE 1: METRICS DASHBOARD (GRAFANA STYLE)
   ========================================== */
function MetricsDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-white">Metrics Cluster Control</h1>
          <p className="text-xs text-gray-400">Real-time resource utilization and alpha extraction parameters.</p>
        </div>
      </div>

      {/* GRAFANA STYLE COUNTERS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'TOTAL CAPITAL UNDER MANAGEMENT', value: 'R 1,482,900.52', change: '+4.2%', color: 'text-emerald-400' },
          { label: 'API THROUGHPUT LATENCY', value: '14.2ms', change: 'Optimal', color: 'text-cyan-400' },
          { label: 'SHARPE RATIO (30D ENGINE)', value: '2.84', change: 'Stable', color: 'text-purple-400' },
          { label: 'ALGORITHMIC DRAWDOWN MAX', value: '-1.12%', change: 'Safe Threshold', color: 'text-rose-400' }
        ].map((stat, idx) => (
          <div key={idx} className="bg-[#161b22] border border-[#30363d] p-4 rounded relative overflow-hidden">
            <div className="text-[10px] text-gray-400 uppercase tracking-wider">{stat.label}</div>
            <div className={`text-xl font-bold mt-2 ${stat.color}`}>{stat.value}</div>
            <div className="text-[10px] text-gray-500 mt-1">Status Check: {stat.change}</div>
          </div>
        ))}
      </div>

      {/* SIMULATED CHARTS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Cluster Grid 1 */}
        <div className="bg-[#161b22] border border-[#30363d] p-4 rounded lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-bold text-gray-300 flex items-center gap-2"><Layers size={14} className="text-emerald-400" /> Pipeline Return Correlator (Real-Time Flux)</span>
            <span className="text-[10px] text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">LIVESTREAM</span>
          </div>
          <div className="h-48 bg-[#0d1117] rounded border border-[#30363d] flex items-end p-2 space-x-1">
            {/* Fake Chart Waveform */}
            {[40, 45, 30, 55, 70, 65, 60, 80, 95, 85, 75, 90, 110, 105, 120, 135, 125, 140, 155, 170, 160, 180, 210].map((val, i) => (
              <div key={i} className="flex-1 bg-gradient-to-t from-emerald-950 to-emerald-500 rounded-t" style={{ height: `${(val/210)*100}%` }} />
            ))}
          </div>
        </div>

        {/* Order Execution Queues */}
        <div className="bg-[#161b22] border border-[#30363d] p-4 rounded">
          <span className="text-xs font-bold text-gray-300 block mb-3 flex items-center gap-2"><Terminal size={14} className="text-amber-400" /> API Stream Logs (stdout)</span>
          <div className="h-48 bg-[#0d1117] p-3 rounded border border-[#30363d] font-mono text-[11px] text-gray-400 space-y-2 overflow-y-hidden">
            <div className="text-emerald-500">[OK] 15:04:12 API.POST /v1/order - Execute BUY hash_x8812</div>
            <div className="text-cyan-500">[INFO] 15:04:31 Websocket Heartbeat acknowledged from JSE Gateway</div>
            <div className="text-amber-500">[WARN] 15:05:01 Slippage anomaly threshold approaching 0.04%</div>
            <div className="text-emerald-500">[OK] 15:05:55 Pipeline Engine Node [ZAR-ALSI-ARB] balance update synchronized</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   PAGE 2: STRATEGY IDE & LAUNCHPAD (AWS / PROMETHEUS CONFIG STYLE)
   ========================================== */
function StrategyIDEDeployPage({ onDeploy }) {
  const [code, setCode] = useState(
`// QUANT_OS Algorithmic Provisioning Script
// Target Asset Asset Class: Equities / Spot Futures
// Rules: Buy if exponential moving average crossover occurs with data verification

function initializePipeline(ctx) {
    const dataSource = ctx.getMarketFeed("JSE:NPN");
    const structuralData = ctx.getResearchIndex("FICA_COMPLIANT_VALUATION");

    if (dataSource.rsi < 30 && structuralData.intrinsicValue > dataSource.price) {
        return {
            action: "BUY",
            allocationRatio: 0.05, // 5% total available risk cluster
            executionRiskProfile: "CONSERVATIVE"
        };
    }
    return null;
}`
  );

  const [researchData, setResearchData] = useState('');
  const [dataSource, setDataSource] = useState('JSE-Live-Feed-v2');
  const [isDeploying, setIsDeploying] = useState(false);
  const [notification, setNotification] = useState('');

  const handleDeployment = (e) => {
    e.preventDefault();
    if (!researchData.trim()) {
      alert("CRITICAL ERROR: Audit protocol requires verified text summary or research framework before infrastructure execution.");
      return;
    }
    setIsDeploying(true);
    setNotification('Compiling investment deployment package...');
    
    setTimeout(() => {
      setIsDeploying(false);
      setNotification('SUCCESS: Deployment engine online. Pipeline active and routing logic to exchange APIs.');
      onDeploy();
      setResearchData('');
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white">Provision New Investment Pipeline</h1>
        <p className="text-xs text-gray-400">Deploy custom algorithmic routing engines down to matching servers. Transactions require code documentation & rationale validation before authorization codes can be issued.</p>
      </div>

      {notification && (
        <div className={`p-3 text-xs rounded border ${notification.includes('SUCCESS') ? 'bg-emerald-950 border-emerald-800 text-emerald-400' : 'bg-blue-950 border-blue-800 text-blue-400'}`}>
          {notification}
        </div>
      )}

      <form onSubmit={handleDeployment} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* CODING CORE CONSOLE */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded overflow-hidden">
            <div className="bg-[#21262d] px-4 py-2 flex items-center justify-between border-b border-[#30363d]">
              <span className="text-xs font-bold text-gray-300 flex items-center gap-2"><FileCode size={14} className="text-sky-400" /> strategy_execution_logic.js</span>
              <span className="text-[10px] text-gray-500">ECMAScript Engine Configured</span>
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full h-80 bg-[#0d1117] p-4 text-xs text-emerald-400 font-mono focus:outline-none focus:ring-0 resize-none leading-relaxed"
              spellCheck="false"
            />
          </div>
        </div>

        {/* METADATA, AUDIT INPUT, AND COMPLIANCE SPECIFICATIONS */}
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] p-4 rounded space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2"><Database size={14} className="text-amber-400" /> Environmental Variables</h3>
            
            <div>
              <label className="block text-[11px] text-gray-400 mb-1">Target Ingestion API Pipeline</label>
              <select 
                value={dataSource}
                onChange={(e) => setDataSource(e.target.value)}
                className="w-full bg-[#0d1117] border border-[#30363d] rounded p-2 text-xs text-gray-300 focus:border-emerald-500 focus:outline-none"
              >
                <option value="JSE-Live-Feed-v2">JSE-Live-Feed-v2 (10ms Latency)</option>
                <option value="Binance-WS-Global">Binance-WS-Global (Crypto Spot)</option>
                <option value="SENS-News-Feed-NLP">SENS-News-Feed-NLP (Text-to-Sentiment)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] text-gray-400 mb-1">Audit Protocol: Rationale & Research Paperwork</label>
              <textarea
                required
                value={researchData}
                onChange={(e) => setResearchData(e.target.value)}
                placeholder="Paste fundamental tracking data, financial analysis metrics, or macro conditions dictating this asset build profile..."
                className="w-full h-28 bg-[#0d1117] border border-[#30363d] rounded p-2 text-xs text-gray-300 focus:border-emerald-500 focus:outline-none placeholder-gray-600 font-sans"
              />
            </div>

            <div className="bg-[#0d1117] p-3 rounded border border-dashed border-[#30363d] text-[11px] text-gray-400 space-y-2">
              <span className="text-amber-400 font-bold flex items-center gap-1"><ShieldAlert size={12} /> Audit Engine Preflight Verification:</span>
              <p>Submitting this payload signs the source deployment code with an execution hash. The transaction cannot be rolled back manually without breaking audit continuity logs.</p>
            </div>

            <button
              type="submit"
              disabled={isDeploying}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-black font-bold py-2.5 px-4 rounded text-xs transition-colors flex items-center justify-center space-x-2"
            >
              <Play size={14} fill="currentColor" />
              <span>{isDeploying ? 'COMPILING CONTAINER...' : 'DEPLOY INVESTMENT INSTANCE'}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

/* ==========================================
   PAGE 3: PIPELINE TELEMETRY (PERFORMANCE)
   ========================================== */
function PipelineTelemetryPage() {
  const instances = [
    { id: "inv-inst-01", name: "Naspers Breakout Engine", status: "Active", uptime: "14d 2h", codeHash: "0x881f...9b2a", yield: "+R 24,190.00", allocation: "R 200,000" },
    { id: "inv-inst-02", name: "ZAR/USD Mean Reversion", status: "Active", uptime: "3d 11h", codeHash: "0x321a...44fe", yield: "-R 1,200.50", allocation: "R 500,000" },
    { id: "inv-inst-03", name: "Capitec Momentum Router", status: "Paused", uptime: "28d 19h", codeHash: "0x992d...11bc", yield: "+R 89,450.12", allocation: "R 350,000" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white">Investment Pipeline Instances</h1>
        <p className="text-xs text-gray-400">Equivalent to your AWS EC2 console instances. Monitor active operational nodes, health status, and live returns profile mapping.</p>
      </div>

      <div className="bg-[#161b22] border border-[#30363d] rounded overflow-hidden">
        <div className="p-4 border-b border-[#30363d] flex items-center bg-[#21262d]">
          <span className="text-xs font-bold text-gray-300">Active Yield Clusters</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#30363d] bg-[#161b22] text-gray-400">
                <th className="p-4 font-semibold">Instance ID</th>
                <th className="p-4 font-semibold">Pipeline Name</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold">Uptime Stack</th>
                <th className="p-4 font-semibold">Code Signature Hash</th>
                <th className="p-4 font-semibold">Committed Load</th>
                <th className="p-4 font-semibold text-right">Net Real-time Yield</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#30363d]">
              {instances.map((inst, idx) => (
                <tr key={idx} className="hover:bg-[#21262d]/50">
                  <td className="p-4 text-sky-400 font-mono font-bold">{inst.id}</td>
                  <td className="p-4 font-medium text-white">{inst.name}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${inst.status === 'Active' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-gray-800 text-gray-400'}`}>
                      {inst.status}
                    </span>
                  </td>
                  <td className="p-4 text-gray-400">{inst.uptime}</td>
                  <td className="p-4 text-gray-500 font-mono">{inst.codeHash}</td>
                  <td className="p-4 text-gray-300">{inst.allocation}</td>
                  <td className={`p-4 text-right font-bold ${inst.yield.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {inst.yield}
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

/* ==========================================
   PAGE 4: IMMUTABLE AUDIT LEDGER
   ========================================== */
function ImmutableLedgerPage() {
  const auditLogs = [
    { timestamp: "2026-05-18 14:22:10", actor: "API_GATEWAY_USER_01", action: "PIPELINE_MUTATION", details: "Deployed version hash 0x881f...9b2a to production node allocation cluster.", meta: "Research: Attached Q2 Macro Analysis Pack." },
    { timestamp: "2026-05-18 10:15:43", actor: "SYSTEM_DAEMON", action: "AUTOMATED_LIMIT_HEALTHCHECK", details: "Instance inv-inst-02 triggered variance risk parameters. Rebalanced capital risk.", meta: "Telemetry Input: Volatility Index spike past 22.4." },
    { timestamp: "2026-05-17 09:00:00", actor: "API_GATEWAY_USER_01", action: "CLUSTER_INITIALIZATION", details: "Provisioned primary engine ledger base node with balance allocation seed R 1,482,900.", meta: "System Seed Authorization." }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white">System Security & Compliance Audit Logs</h1>
        <p className="text-xs text-gray-400">Cryptographically signed verification chain monitoring code modifications, text documentation packages, and actual execution triggers for structural risk management.</p>
      </div>

      <div className="space-y-3">
        {auditLogs.map((log, idx) => (
          <div key={idx} className="bg-[#161b22] border border-[#30363d] rounded p-4 font-mono text-xs space-y-2">
            <div className="flex flex-col sm:flex-row sm:justify-between text-gray-400 border-b border-[#30363d] pb-2 gap-1">
              <div className="flex items-center space-x-2">
                <span className="text-emerald-400 font-bold bg-[#0d1117] px-2 py-0.5 rounded border border-[#30363d]">{log.action}</span>
                <span className="text-gray-500">by {log.actor}</span>
              </div>
              <span className="text-gray-500 text-[11px]">{log.timestamp}</span>
            </div>
            <div className="text-gray-200 pt-1">
              <span className="text-gray-500 font-sans">Execution Trace:</span> {log.details}
            </div>
            <div className="text-[11px] text-amber-500/90 bg-[#0d1117] p-2 rounded border border-[#30363d]/60">
              <span className="text-gray-500 font-sans">Verified Rationale Payload:</span> {log.meta}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}