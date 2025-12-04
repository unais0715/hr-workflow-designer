import React, { useEffect, useState } from 'react';
import type { AppNode, AutomationAction } from '../../types';
import { mockApi } from '../../api/mockApi';

interface ConfigPanelProps {
  selectedNode: AppNode | null;
  onChange: (nodeId: string, newData: any) => void;
}

const ConfigPanel: React.FC<ConfigPanelProps> = ({ selectedNode, onChange }) => {
  const [automations, setAutomations] = useState<AutomationAction[]>([]);

  useEffect(() => {
    mockApi.getAutomations().then(setAutomations);
  }, []);

  if (!selectedNode) {
    return (
      <div className="p-4 text-gray-500 text-sm">
        Select a node to configure its properties.
      </div>
    );
  }

  const handleChange = (field: string, value: any) => {
    onChange(selectedNode.id, { ...selectedNode.data, [field]: value });
  };

  return (
    <div className="w-80 border-l border-gray-200 bg-white h-full overflow-y-auto p-4 shadow-xl z-10">
      <div className="mb-6 pb-4 border-b">
        <h3 className="text-lg font-semibold text-gray-800">Configuration</h3>
        <span className="text-xs text-gray-400 uppercase">ID: {selectedNode.id}</span>
      </div>

      <div className="space-y-4">
        {/* Common Field: Label */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Label</label>
          <input
            type="text"
            className="w-full px-3 py-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            value={selectedNode.data.label}
            onChange={(e) => handleChange('label', e.target.value)}
          />
        </div>

        {/* --- START NODE --- */}
        {selectedNode.type === 'start' && (
           <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Metadata (JSON)</label>
             <textarea
               className="w-full px-3 py-2 border rounded-md text-sm h-24 font-mono"
               placeholder='{"source": "linkedin"}'
               value={selectedNode.data.metadata || ''}
               onChange={(e) => handleChange('metadata', e.target.value)}
             />
             <p className="text-[10px] text-gray-400 mt-1">Optional key-value pairs</p>
           </div>
        )}

        {/* --- TASK NODE --- */}
        {selectedNode.type === 'task' && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                className="w-full px-3 py-2 border rounded-md text-sm"
                rows={3}
                value={selectedNode.data.description || ''}
                onChange={(e) => handleChange('description', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Assignee</label>
              <input
                type="text"
                className="w-full px-3 py-2 border rounded-md text-sm"
                value={selectedNode.data.assignee || ''}
                onChange={(e) => handleChange('assignee', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
              <input
                type="date"
                className="w-full px-3 py-2 border rounded-md text-sm"
                value={selectedNode.data.dueDate || ''}
                onChange={(e) => handleChange('dueDate', e.target.value)}
              />
            </div>
          </>
        )}

        {/* --- APPROVAL NODE --- */}
        {selectedNode.type === 'approval' && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Approver Role</label>
              <select
                className="w-full px-3 py-2 border rounded-md text-sm"
                value={selectedNode.data.role || ''}
                onChange={(e) => handleChange('role', e.target.value)}
              >
                <option value="">Select Role</option>
                <option value="Manager">Manager</option>
                <option value="HRBP">HRBP</option>
                <option value="Director">Director</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Auto-approve Threshold</label>
              <input
                type="number"
                className="w-full px-3 py-2 border rounded-md text-sm"
                placeholder="e.g. 5000"
                value={selectedNode.data.threshold || ''}
                onChange={(e) => handleChange('threshold', Number(e.target.value))}
              />
            </div>
          </>
        )}

        {/* --- AUTOMATED NODE --- */}
        {selectedNode.type === 'automated' && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Action</label>
              <select
                className="w-full px-3 py-2 border rounded-md text-sm"
                value={selectedNode.data.actionId || ''}
                onChange={(e) => {
                   onChange(selectedNode.id, { ...selectedNode.data, actionId: e.target.value, params: {} });
                }}
              >
                <option value="">Select Action</option>
                {automations.map(a => <option key={a.id} value={a.id}>{a.label}</option>)}
              </select>
            </div>
            
            {selectedNode.data.actionId && (
              <div className="bg-gray-50 p-3 rounded-md border">
                <p className="text-xs font-semibold text-gray-500 mb-2">Parameters</p>
                {automations.find(a => a.id === selectedNode.data.actionId)?.params.map(param => (
                  <div key={param} className="mb-2">
                     <label className="block text-xs text-gray-600 mb-1 capitalize">{param}</label>
                     <input 
                        type="text"
                        className="w-full px-2 py-1 border rounded text-xs"
                        value={selectedNode.data.params?.[param] || ''}
                        onChange={(e) => {
                            const newParams = { ...selectedNode.data.params, [param]: e.target.value };
                            handleChange('params', newParams);
                        }}
                     />
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* --- END NODE --- */}
        {selectedNode.type === 'end' && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">End Message</label>
              <textarea
                 className="w-full px-3 py-2 border rounded-md text-sm"
                 value={selectedNode.data.endMessage || ''}
                 onChange={(e) => handleChange('endMessage', e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 mt-2">
              <input 
                type="checkbox" 
                id="summaryFlag"
                checked={selectedNode.data.includeSummary || false}
                onChange={(e) => handleChange('includeSummary', e.target.checked)}
              />
              <label htmlFor="summaryFlag" className="text-sm text-gray-700">Include Workflow Summary</label>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ConfigPanel;