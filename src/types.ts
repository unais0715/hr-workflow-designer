import type { Node } from 'reactflow';

export type WorkflowNodeType = 'start' | 'task' | 'approval' | 'automated' | 'end';

export interface BaseNodeData {
  label: string;
  [key: string]: any;
}

export interface StartNodeData extends BaseNodeData {
  metadata?: string; // Storing key-value as JSON string for simplicity
}

export interface TaskNodeData extends BaseNodeData {
  assignee: string;
  dueDate: string;
  description?: string;
}

export interface ApprovalNodeData extends BaseNodeData {
  role: string;
  threshold?: number;
}

export interface AutomatedNodeData extends BaseNodeData {
  actionId: string;
  params: Record<string, string>;
}

export interface EndNodeData extends BaseNodeData {
  endMessage?: string;
  includeSummary?: boolean;
}

// Union type for all possible data
export type NodeData = StartNodeData | TaskNodeData | ApprovalNodeData | AutomatedNodeData | EndNodeData;

export type AppNode = Node<NodeData>;

export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

export interface SimulationLog {
  step: number;
  nodeId: string;
  nodeType: string;
  status: 'Success' | 'Pending' | 'Failed';
  message: string;
  timestamp: string;
}