
import React from 'react';
import { AgentConfig, ComponentType, AgentPart } from '../types';
import DropZone from './DropZone';
import DraggableComponent from './DraggableComponent';

interface AgentChassisProps {
  config: AgentConfig;
  onDrop: (type: ComponentType, partId: string) => void;
}

const AgentChassis: React.FC<AgentChassisProps> = ({ config, onDrop }) => {
  return (
    <div className="bg-gray-900/50 p-6 rounded-2xl border border-cyan-500/30 shadow-2xl shadow-cyan-500/10 h-full">
      <h2 className="text-2xl font-orbitron text-center mb-6 text-cyan-300">CHASIS DEL AGENTE: <span className="font-bold text-white">agente_reloj</span></h2>
      <div className="relative border-2 border-dashed border-gray-700 rounded-lg p-4 min-h-[400px]">
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center space-y-2">
            <div className="w-20 h-20 bg-cyan-900/50 rounded-full flex items-center justify-center border-2 border-cyan-500 animate-pulse">
                <span className="font-orbitron text-cyan-300">CPU</span>
            </div>
            <div className="h-12 w-1 bg-gray-600"></div>
        </div>

        <div className="absolute top-[calc(50%-110px)] left-[calc(50%-180px)] transform -translate-y-1/2 -translate-x-1/2">
            <div className="w-16 h-1 bg-gray-600 absolute top-1/2 -right-16 transform -translate-y-1/2"></div>
            <DropZone type={ComponentType.INSTRUCTION} onDrop={onDrop} part={config.instruction} label="Instruction" />
        </div>

        <div className="absolute top-[calc(50%+110px)] left-[calc(50%-180px)] transform -translate-y-1/2 -translate-x-1/2">
             <div className="w-16 h-1 bg-gray-600 absolute top-1/2 -right-16 transform -translate-y-1/2"></div>
            <DropZone type={ComponentType.TOOLS} onDrop={onDrop} part={config.tools} label="Tools" />
        </div>
        
        <div className="absolute top-1/2 left-[calc(50%+180px)] transform -translate-y-1/2 -translate-x-1/2">
            <div className="w-16 h-1 bg-gray-600 absolute top-1/2 -left-16 transform -translate-y-1/2"></div>
            <DropZone type={ComponentType.MODEL} onDrop={onDrop} part={config.model} label="Model" />
        </div>

        <div className="absolute bottom-4 right-4 text-xs text-gray-500">
            root_agent = Agent(...)
        </div>
      </div>
    </div>
  );
};

export default AgentChassis;
