import { Play, CheckSquare, FileCheck, Zap, Flag } from 'lucide-react';
import type { NodeProps } from 'reactflow';
import NodeWrapper from './NodeWrapper';

export const StartNode = (props: NodeProps) => (
  <NodeWrapper {...props} label={props.data.label} icon={Play} type="Start" colorClass="bg-emerald-500" isStart />
);

export const TaskNode = (props: NodeProps) => (
  <NodeWrapper {...props} label={props.data.label} icon={CheckSquare} type="Task" colorClass="bg-blue-500" />
);

export const ApprovalNode = (props: NodeProps) => (
  <NodeWrapper {...props} label={props.data.label} icon={FileCheck} type="Approval" colorClass="bg-purple-500" />
);

export const AutomatedNode = (props: NodeProps) => (
  <NodeWrapper {...props} label={props.data.label} icon={Zap} type="Automated" colorClass="bg-orange-500" />
);

export const EndNode = (props: NodeProps) => (
  <NodeWrapper {...props} label={props.data.label} icon={Flag} type="End" colorClass="bg-red-500" isEnd />
);

export const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedNode,
  end: EndNode,
};