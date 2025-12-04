import React from 'react';
import type { SimulationLog } from '../../types';
import { X, CheckCircle, AlertCircle, Clock } from 'lucide-react';

interface SandboxPanelProps {
  logs: SimulationLog[];
  isOpen: boolean;
  onClose: () => void;
  isLoading: boolean;
}

const SandboxPanel: React.FC<SandboxPanelProps> = ({ logs, isOpen, onClose, isLoading }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="bg-white w-[600px] h-[500px] rounded-xl shadow-2xl flex flex-col overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b bg-gray-50">
          <h2 className="font-bold text-gray-800 flex items-center gap-2">
             Test Workflow Execution
          </h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded-full"><X size={20}/></button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {isLoading && (
            <div className="flex items-center justify-center h-full text-blue-600 gap-2">
                <Clock className="animate-spin" /> Simulating logic...
            </div>
          )}
          
          {!isLoading && logs.length === 0 && (
             <p className="text-center text-gray-400 mt-10">No execution logs generated.</p>
          )}

          {!isLoading && logs.map((log) => (
            <div key={log.step} className="flex gap-3 items-start p-3 rounded-lg border bg-slate-50">
                <div className="mt-1">
                    {log.status === 'Success' ? <CheckCircle className="text-green-500" size={18}/> : <AlertCircle className="text-red-500" size={18} />}
                </div>
                <div>
                    <div className="flex items-center gap-2">
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-gray-200">{log.nodeType}</span>
                        <span className="text-xs text-gray-400">{new Date(log.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <p className="text-sm text-gray-800 mt-1">{log.message}</p>
                </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SandboxPanel;