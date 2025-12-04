import type { AppNode, AutomationAction, SimulationLog } from '../types';
import type { Edge } from 'reactflow';

const AUTOMATIONS: AutomationAction[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
  { id: 'generate_pdf', label: 'Generate Contract PDF', params: ['template_id', 'employee_name'] },
  { id: 'slack_alert', label: 'Send Slack Alert', params: ['channel', 'message'] },
];

export const mockApi = {
  // GET /automations
  getAutomations: async (): Promise<AutomationAction[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(AUTOMATIONS), 300);
    });
  },

  // POST /simulate
  simulateWorkflow: async (nodes: AppNode[], edges: Edge[]): Promise<SimulationLog[]> => {
    return new Promise((resolve) => {
      // Simulate network delay
      setTimeout(() => {
        const logs: SimulationLog[] = [];
        let step = 1;

        // 1. Find Start Node
        const startNode = nodes.find((n) => n.type === 'start');
        
        if (!startNode) {
            resolve([{ 
              step: 0, 
              nodeId: 'error', 
              nodeType: 'system', 
              status: 'Failed', 
              message: 'Error: Workflow must have a Start Node.', 
              timestamp: new Date().toISOString() 
            }]);
            return;
        }

        // Helper function to generate detailed messages based on node type
        const getLogMessage = (node: AppNode): string => {
          switch (node.type) {
            case 'start':
              return `Workflow initiated: "${node.data.label}"`;
            
            case 'task':
              const assignee = node.data.assignee || 'Unassigned';
              const date = node.data.dueDate || 'No Date';
              return `Task "${node.data.label}" assigned to ${assignee} (Due: ${date})`;
            
            case 'approval':
              const role = node.data.role || 'Admin';
              return `Approval request sent to role: ${role}. Waiting for decision...`;
            
            case 'automated':
              const action = node.data.actionId || 'Unknown Action';
              // Convert params object to readable string (e.g., "to: bob@test.com, subject: Hello")
              const paramDetails = node.data.params 
                ? Object.entries(node.data.params).map(([key, val]) => `${key}: "${val}"`).join(', ')
                : 'No parameters';
              
              if (action === 'send_email') {
                 return `[MOCK EMAIL SENT] To: ${node.data.params?.to || '?'}, Subject: ${node.data.params?.subject || '?'}`;
              }
              return `System Action Triggered: ${action} [${paramDetails}]`;

            case 'end':
              return `Workflow completed successfully.`;
              
            default:
              return `Executed node: ${node.data.label}`;
          }
        };

        // 2. Traversal Logic (Depth First Search)
        const traverse = (nodeId: string) => {
          const node = nodes.find((n) => n.id === nodeId);
          if (!node) return;

          // Add log for current node
          logs.push({
            step: step++,
            nodeId: node.id,
            nodeType: node.type || 'unknown',
            status: 'Success',
            message: getLogMessage(node),
            timestamp: new Date().toISOString()
          });

          // Find connected outgoing edges
          const outgoingEdges = edges.filter((e) => e.source === nodeId);
          
          // Traverse children
          outgoingEdges.forEach((edge) => traverse(edge.target));
        };

        // Start execution
        traverse(startNode.id);
        
        resolve(logs);
      }, 800); // 800ms simulated delay
    });
  }
};