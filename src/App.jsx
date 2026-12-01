
import './App.css'
 import  { useState, useEffect } from 'react';
import { 
  Fuel, 
  Droplet,  AlertTriangle, 
  CheckCircle2, 
  Clock,  ArrowUpRight, 
  RefreshCw, 
  Lock, 
  Unlock, Receipt,
  CreditCard, Banknote,
  Smartphone
} from 'lucide-react';


  

// Mock initial state - replace with Django REST Framework API calls
const INITIAL_TANKS = [
  { id: 'T1', product: 'PMS (Petrol)', capacity: 30000, current: 21450, temp: 26.4, waterLevel: 0.2, status: 'OK' },
  { id: 'T2', product: 'AGO (Diesel)', capacity: 45000, current: 8200, temp: 25.8, waterLevel: 0.5, status: 'LOW' },
  { id: 'T3', product: 'IK (Kerosene)', capacity: 15000, current: 11200, temp: 26.1, waterLevel: 0.0, status: 'OK' },
];

const INITIAL_PUMPS = [
  { id: 'P-01', nozzle: 'A', product: 'PMS', status: 'DISPENSING', liters: 34.50, amount: 110400, attendant: 'J. Mwangi', pricePerLiter: 3200 },
  { id: 'P-02', nozzle: 'B', product: 'PMS', status: 'IDLE', liters: 0.00, amount: 0, attendant: 'J. Mwangi', pricePerLiter: 3200 },
  { id: 'P-03', nozzle: 'A', product: 'AGO', status: 'DISPENSING', liters: 112.00, amount: 347200, attendant: 'S. Kato', pricePerLiter: 3100 },
  { id: 'P-04', nozzle: 'B', product: 'AGO', status: 'LOCKED', liters: 0.00, amount: 0, attendant: 'Unassigned', pricePerLiter: 3100 },
  { id: 'P-05', nozzle: 'A', product: 'PMS', status: 'IDLE', liters: 0.00, amount: 0, attendant: 'A. Hassan', pricePerLiter: 3200 },
  { id: 'P-06', nozzle: 'B', product: 'IK', status: 'OFFLINE', liters: 0.00, amount: 0, attendant: 'Unassigned', pricePerLiter: 2950 },
];

const RECENT_TRANSACTIONS = [
  { id: 'TXN-8941', time: '18:28:14', pump: 'P-01', product: 'PMS', volume: 25.00, total: 80000, method: 'CASH', attendant: 'J. Mwangi' },
  { id: 'TXN-8940', time: '18:24:02', pump: 'P-03', product: 'AGO', volume: 80.50, total: 249550, method: 'FLEET_CARD', attendant: 'S. Kato' },
  { id: 'TXN-8939', time: '18:19:45', pump: 'P-05', product: 'PMS', volume: 15.62, total: 50000, method: 'MOBILE_MONEY', attendant: 'A. Hassan' },
  { id: 'TXN-8938', time: '18:12:30', pump: 'P-01', product: 'PMS', volume: 40.00, total: 128000, method: 'POS_CARD', attendant: 'J. Mwangi' },
  { id: 'TXN-8937', time: '18:05:11', pump: 'P-03', product: 'AGO', volume: 150.00, total: 465000, method: 'FLEET_CARD', attendant: 'S. Kato' },
];

export default function StationDashboard() {
  const [tanks, setTanks] = useState(INITIAL_TANKS);
  const [pumps, setPumps] = useState(INITIAL_PUMPS);
  const [transactions, setTransactions] = useState(RECENT_TRANSACTIONS);
  const [activeShift, setActiveShift] = useState({
    id: 'SHF-2026-1123-B',
    supervisor: 'D. Mushi',
    startedAt: '14:00:00',
    totalSales: 14850200,
    totalVolume: 4680.5,
  });

  // Simulate live pump polling (Replace with WebSocket / Django Channels in production)
  useEffect(() => {
    const interval = setInterval(() => {
      setPumps(currentPumps =>
        currentPumps.map(pump => {
          if (pump.status === 'DISPENSING') {
            const addedLiters = +(Math.random() * 1.5).toFixed(2);
            const newLiters = +(pump.liters + addedLiters).toFixed(2);
            return {
              ...pump,
              liters: newLiters,
              amount: Math.round(newLiters * pump.pricePerLiter),
            };
          }
          return pump;
        })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const togglePumpLock = (pumpId) => {
    setPumps(pumps.map(p => {
      if (p.id === pumpId && (p.status === 'IDLE' || p.status === 'LOCKED')) {
        return { ...p, status: p.status === 'LOCKED' ? 'IDLE' : 'LOCKED' };
      }
      return p;
    }));
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'DISPENSING':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'IDLE':
        return 'bg-slate-100 text-slate-700 border-slate-300';
      case 'LOCKED':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'OFFLINE':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPaymentIcon = (method) => {
    switch (method) {
      case 'CASH': return <Banknote className="w-4 h-4 text-emerald-600" />;
      case 'POS_CARD':
      case 'FLEET_CARD': return <CreditCard className="w-4 h-4 text-blue-600" />;
      case 'MOBILE_MONEY': return <Smartphone className="w-4 h-4 text-purple-600" />;
      default: return <Receipt className="w-4 h-4 text-slate-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans">
      {/* Top Operational Header */}
      <header className="bg-slate-900 text-white border-b border-slate-800 px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-amber-500 p-2 rounded text-slate-950">
            <Fuel className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-wide uppercase">Station 04 — Dar es Salaam Central</h1>
            <p className="text-xs text-slate-400">Shift: <span className="font-mono text-slate-200">{activeShift.id}</span> • Sup: {activeShift.supervisor}</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-4 text-xs border-r border-slate-700 pr-6">
            <div>
              <span className="text-slate-400 block">PMS Price</span>
              <span className="font-mono font-semibold text-sm">3,200 TZS</span>
            </div>
            <div>
              <span className="text-slate-400 block">AGO Price</span>
              <span className="font-mono font-semibold text-sm">3,100 TZS</span>
            </div>
            <div>
              <span className="text-slate-400 block">IK Price</span>
              <span className="font-mono font-semibold text-sm">2,950 TZS</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium bg-emerald-950 text-emerald-400 border border-emerald-800">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              ATG Controller Online
            </span>
            <button 
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded border border-slate-700 flex items-center gap-1.5 transition"
              onClick={() => window.location.reload()}
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Sync
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="p-6 max-w-[1600px] mx-auto space-y-6">
        
        {/* KPI Summary Strip */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded border border-slate-200 shadow-xs">
            <div className="flex justify-between items-start">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Shift Gross Revenue</span>
              <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded flex items-center">
                +4.2% <ArrowUpRight className="w-3 h-3 ml-0.5" />
              </span>
            </div>
            <div className="mt-2 font-mono text-2xl font-bold text-slate-900">
              {activeShift.totalSales.toLocaleString()} <span className="text-xs font-normal text-slate-500">TZS</span>
            </div>
            <p className="text-xs text-slate-500 mt-1">Started at {activeShift.startedAt}</p>
          </div>

          <div className="bg-white p-4 rounded border border-slate-200 shadow-xs">
            <div className="flex justify-between items-start">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Total Volume Dispensed</span>
              <Droplet className="w-4 h-4 text-blue-600" />
            </div>
            <div className="mt-2 font-mono text-2xl font-bold text-slate-900">
              {activeShift.totalVolume.toLocaleString()} <span className="text-xs font-normal text-slate-500">Liters</span>
            </div>
            <p className="text-xs text-slate-500 mt-1">PMS: 2,840L • AGO: 1,840.5L</p>
          </div>

          <div className="bg-white p-4 rounded border border-slate-200 shadow-xs">
            <div className="flex justify-between items-start">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Active Nozzles</span>
              <Fuel className="w-4 h-4 text-amber-600" />
            </div>
            <div className="mt-2 font-mono text-2xl font-bold text-slate-900">
              {pumps.filter(p => p.status === 'DISPENSING').length} <span className="text-sm font-normal text-slate-500">/ {pumps.length} Pumps</span>
            </div>
            <p className="text-xs text-slate-500 mt-1">1 Locked • 1 Maintenance Offline</p>
          </div>

          <div className="bg-white p-4 rounded border border-slate-200 shadow-xs">
            <div className="flex justify-between items-start">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">System Alerts</span>
              <AlertTriangle className="w-4 h-4 text-red-600" />
            </div>
            <div className="mt-2 font-mono text-2xl font-bold text-red-600">
              1 <span className="text-xs font-normal text-slate-500">Low Stock Warning</span>
            </div>
            <p className="text-xs text-slate-600 mt-1 font-medium">Tank T2 (AGO) below 20% threshold</p>
          </div>
        </section>

        {/* Underground Tank Gauges (ATG) */}
        <section className="bg-white rounded border border-slate-200 shadow-xs">
          <div className="px-5 py-3.5 border-b border-slate-200 flex justify-between items-center">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800">Underground Storage Tanks (ATG Live)</h2>
            <span className="text-xs text-slate-500 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> Updated just now
            </span>
          </div>
          <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-6">
            {tanks.map((tank) => {
              const fillPercentage = Math.round((tank.current / tank.capacity) * 100);
              const isLow = fillPercentage <= 20;

              return (
                <div key={tank.id} className="border border-slate-200 rounded p-4 bg-slate-50/50">
                  <div className="flex justify-between items-center mb-2">
                    <div>
                      <span className="text-xs font-mono font-bold text-slate-500 mr-2">{tank.id}</span>
                      <span className="font-bold text-sm text-slate-900">{tank.product}</span>
                    </div>
                    {isLow ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded bg-red-100 text-red-800">
                        <AlertTriangle className="w-3 h-3" /> REORDER
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                        <CheckCircle2 className="w-3 h-3" /> NORMAL
                      </span>
                    )}
                  </div>

                  {/* Tank Progress Bar */}
                  <div className="w-full bg-slate-200 h-4 rounded-xs overflow-hidden my-3 border border-slate-300">
                    <div 
                      className={`h-full transition-all duration-500 ${isLow ? 'bg-red-600' : 'bg-blue-600'}`}
                      style={{ width: `${fillPercentage}%` }}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs pt-1 border-t border-slate-200">
                    <div>
                      <span className="text-slate-500 block">Volume</span>
                      <span className="font-mono font-bold text-slate-900">{tank.current.toLocaleString()} L</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Capacity</span>
                      <span className="font-mono text-slate-700">{tank.capacity.toLocaleString()} L ({fillPercentage}%)</span>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-500 block">Temp / H2O</span>
                      <span className="font-mono text-slate-700">{tank.temp}°C / {tank.waterLevel}cm</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Forecourt Dispensers & Live Ledger Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          
          {/* Forecourt Pump Matrix (7 Columns) */}
          <section className="xl:col-span-7 bg-white rounded border border-slate-200 shadow-xs flex flex-col">
            <div className="px-5 py-3.5 border-b border-slate-200 flex justify-between items-center">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800">Forecourt Dispenser Control</h2>
              <div className="flex gap-2 text-xs">
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-xs bg-emerald-500"></span> Active</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-xs bg-slate-400"></span> Idle</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-xs bg-amber-500"></span> Locked</span>
              </div>
            </div>

            <div className="p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {pumps.map((pump) => (
                <div 
                  key={pump.id} 
                  className={`border rounded p-3.5 flex flex-col justify-between transition ${
                    pump.status === 'DISPENSING' ? 'border-emerald-400 bg-emerald-50/20' : 'border-slate-200 bg-white'
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-mono font-bold text-base text-slate-900">{pump.id} <span className="text-xs font-normal text-slate-500">({pump.nozzle})</span></span>
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded border ${getStatusBadge(pump.status)}`}>
                        {pump.status}
                      </span>
                    </div>

                    <div className="text-xs text-slate-500 mb-3 flex justify-between">
                      <span>Grade: <strong className="text-slate-800">{pump.product}</strong></span>
                      <span>Op: {pump.attendant}</span>
                    </div>

                    {/* Digital Dispenser Readout */}
                    <div className="bg-slate-900 text-amber-400 p-2.5 rounded font-mono mb-3 border border-slate-800">
                      <div className="flex justify-between items-baseline">
                        <span className="text-[10px] text-slate-400 uppercase">TZS</span>
                        <span className="text-lg font-bold tracking-wider">{pump.amount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-baseline mt-1 pt-1 border-t border-slate-800">
                        <span className="text-[10px] text-slate-400 uppercase">LITERS</span>
                        <span className="text-sm font-semibold text-emerald-400">{pump.liters.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Pump Quick Actions */}
                  <div className="flex gap-2">
                    <button
                      disabled={pump.status === 'DISPENSING' || pump.status === 'OFFLINE'}
                      onClick={() => togglePumpLock(pump.id)}
                      className="w-full py-1.5 px-2 text-xs font-semibold rounded border border-slate-300 bg-slate-50 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 text-slate-700 transition"
                    >
                      {pump.status === 'LOCKED' ? (
                        <><Unlock className="w-3.5 h-3.5 text-emerald-600" /> Authorize</>
                      ) : (
                        <><Lock className="w-3.5 h-3.5 text-amber-600" /> Lock Nozzle</>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Live Transaction Feed (5 Columns) */}
          <section className="xl:col-span-5 bg-white rounded border border-slate-200 shadow-xs flex flex-col">
            <div className="px-5 py-3.5 border-b border-slate-200 flex justify-between items-center">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800">Recent Dispense Logs</h2>
              <button className="text-xs font-semibold text-blue-600 hover:text-blue-800">
                View Full Ledger &rarr;
              </button>
            </div>

            <div className="overflow-x-auto flex-1">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase text-slate-500">
                    <th className="py-2.5 px-4">Time / ID</th>
                    <th className="py-2.5 px-3">Pump</th>
                    <th className="py-2.5 px-3 text-right">Vol (L)</th>
                    <th className="py-2.5 px-3 text-right">Amount (TZS)</th>
                    <th className="py-2.5 px-4 text-center">Pay</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs">
                  {transactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-slate-50 transition">
                      <td className="py-2.5 px-4">
                        <div className="font-mono font-semibold text-slate-900">{tx.time}</div>
                        <div className="text-[11px] text-slate-500 font-mono">{tx.id}</div>
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="font-mono font-bold text-slate-800">{tx.pump}</span>
                        <span className="block text-[11px] text-slate-500">{tx.product}</span>
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-medium text-slate-800">
                        {tx.volume.toFixed(2)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-bold text-slate-900">
                        {tx.total.toLocaleString()}
                      </td>
                      <td className="py-2.5 px-4">
                        <div className="flex items-center justify-center" title={tx.method}>
                          {getPaymentIcon(tx.method)}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

        </div>
      </main>
    </div>
  );

  
}

