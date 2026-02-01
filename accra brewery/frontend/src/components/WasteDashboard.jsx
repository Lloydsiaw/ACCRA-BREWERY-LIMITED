import React, { useEffect, useState } from "react";
import { Trash2, TrendingDown, ArrowRight } from "lucide-react";

function WasteDashboard() {
    const [waste, setWaste] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("http://127.0.0.1:8000/api/waste/")
            .then(res => res.json())
            .then(data => {
                setWaste(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="p-8 text-white text-center">Analysing waste metrics...</div>;

    return (
        <div className="p-6 bg-slate-900 rounded-3xl shadow-2xl border border-slate-800">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <Trash2 className="text-orange-400 w-8 h-8" />
                    <h2 className="text-3xl font-bold text-white tracking-tight">Waste Monitoring</h2>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-orange-500/10 text-orange-400 rounded-xl border border-orange-500/20">
                    <TrendingDown size={18} />
                    <span className="text-sm font-semibold">-12.5% this month</span>
                </div>
            </div>

            <div className="space-y-4">
                {waste.map(w => (
                    <div key={w.id} className="flex items-center justify-between p-4 bg-slate-800/30 rounded-2xl border border-slate-700/50 hover:bg-slate-800/50 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-slate-700 rounded-xl">
                                <div className="w-8 h-8 rounded bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center font-bold text-white">
                                    {w.waste_type[0]}
                                </div>
                            </div>
                            <div>
                                <h4 className="text-white font-medium">{w.department}</h4>
                                <p className="text-slate-400 text-sm">{w.waste_type}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-6">
                            <div className="text-right">
                                <span className="text-2xl font-bold text-white">{w.quantity_kg}</span>
                                <span className="text-slate-400 ml-1">kg</span>
                            </div>
                            <ArrowRight className="text-slate-600" size={20} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default WasteDashboard;
