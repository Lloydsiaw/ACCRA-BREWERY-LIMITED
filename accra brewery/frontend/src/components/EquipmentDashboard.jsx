import React, { useEffect, useState } from "react";
import { Activity, Thermometer, Zap } from "lucide-react";

function EquipmentDashboard() {
  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/equipment/")
      .then(res => res.json())
      .then(data => {
        setEquipment(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-8 text-white">Loading equipment data...</div>;

  return (
    <div className="p-6 bg-slate-900 rounded-3xl shadow-2xl border border-slate-800 backdrop-blur-xl">
      <div className="flex items-center gap-3 mb-8">
        <Activity className="text-emerald-400 w-8 h-8" />
        <h2 className="text-3xl font-bold text-white tracking-tight">Equipment Health</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {equipment.map(item => (
          <div key={item.id} className="group relative p-6 bg-slate-800/50 rounded-2xl border border-slate-700 hover:border-emerald-500/50 transition-all duration-300 hover:scale-[1.02]">
            <div className="absolute top-4 right-4 h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            
            <h3 className="text-xl font-semibold text-white mb-2">{item.name}</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center text-slate-400">
                <span>Status</span>
                <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-medium border border-emerald-500/20">
                  {item.status}
                </span>
              </div>
              
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Health Score</span>
                  <span className="text-white font-mono">{item.health_score}%</span>
                </div>
                <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-1000" 
                    style={{ width: `${item.health_score}%` }}
                  />
                </div>
              </div>
              
              <div className="pt-4 flex items-center gap-2 text-xs text-slate-500">
                <Zap size={14} />
                <span>Last Maintenance: {item.last_maintenance}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EquipmentDashboard;
