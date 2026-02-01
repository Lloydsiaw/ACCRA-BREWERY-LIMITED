import React from 'react';
import EquipmentDashboard from './components/EquipmentDashboard';
import WasteDashboard from './components/WasteDashboard';
import { LayoutGrid, BarChart3, Settings, ShieldAlert } from 'lucide-react';

function App() {
    return (
        <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-emerald-500/30">
            {/* Sidebar / Nav */}
            <aside className="fixed left-0 top-0 h-full w-20 bg-slate-950 border-r border-slate-900 flex flex-col items-center py-8 gap-10 z-50">
                <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
                    <span className="text-2xl font-black text-black">A</span>
                </div>
                <nav className="flex flex-col gap-6 text-slate-500">
                    <button className="p-3 hover:text-emerald-400 transition-colors bg-slate-900 rounded-xl text-emerald-400 border border-slate-800"><LayoutGrid /></button>
                    <button className="p-3 hover:text-emerald-400 transition-colors"><BarChart3 /></button>
                    <button className="p-3 hover:text-emerald-400 transition-colors"><ShieldAlert /></button>
                    <button className="p-3 hover:text-emerald-400 transition-colors mt-auto"><Settings /></button>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="pl-20 min-h-screen">
                <header className="h-20 border-b border-slate-900 flex items-center justify-between px-10 sticky top-0 bg-[#020617]/80 backdrop-blur-md z-40">
                    <div>
                        <h1 className="text-xl font-bold text-white">Accra Brewery Limited Dashboard</h1>
                        <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">Predictive Maintenance & Sustainability</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <p className="text-sm font-medium text-white">Operations Manager</p>
                            <p className="text-xs text-emerald-500">System Online</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-slate-700 to-slate-800 border border-slate-600 shadow-xl" />
                    </div>
                </header>

                <div className="p-10 max-w-7xl mx-auto space-y-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                        <section className="lg:col-span-8">
                            <EquipmentDashboard />
                        </section>
                        <section className="lg:col-span-4">
                            <WasteDashboard />
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default App;
