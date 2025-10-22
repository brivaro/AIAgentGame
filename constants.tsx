
import React from 'react';
import { AgentPart, ComponentType } from './types';

const BrainIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.363-.448-4.557-8.56a2 2 0 00-3.483 0L3.93 14.432a2 2 0 00-1.022.547m16.52 0a2 2 0 01-1.022.547l-2.363.448-4.557 8.56a2 2 0 01-3.483 0L3.93 15.975a2 2 0 01-1.022-.547m16.52 0l-2.363.448m0 0l-4.557 8.56" /></svg>;
const ChipIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M12 6V3m0 18v-3M5.636 5.636l1.414 1.414m10.05-1.414l-1.414 1.414M5.636 18.364l1.414-1.414m10.05 1.414l-1.414-1.414M12 12a5 5 0 11-10 0 5 5 0 0110 0z" /></svg>;
const ToolIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;

export const AVAILABLE_PARTS: AgentPart[] = [
  // FIX: Updated model display name from "Gemini 1.5 Flash" to "Gemini 2.5 Flash".
  { id: 'm1', name: 'Gemini 2.5 Flash', description: 'Un modelo de lenguaje potente y rápido, ideal para tareas de razonamiento.', type: ComponentType.MODEL, icon: <BrainIcon /> },
  { id: 'm2', name: 'Logic Calculator v2', description: 'Un modelo simple diseñado para operaciones matemáticas básicas.', type: ComponentType.MODEL, icon: <BrainIcon /> },
  
  { id: 'i1', name: 'Instrucción de Reloj', description: 'Eres un asistente servicial que informa la hora. Usa la herramienta "get_current_time" para ello.', type: ComponentType.INSTRUCTION, icon: <ChipIcon /> },
  { id: 'i2', name: 'Instrucción de Poeta', description: 'Eres un poeta que responde a todo con un haiku misterioso.', type: ComponentType.INSTRUCTION, icon: <ChipIcon /> },

  { id: 't1', name: 'Herramienta: get_current_time', description: 'Devuelve la hora actual en una ciudad específica (New York, París, Tokio).', type: ComponentType.TOOLS, icon: <ToolIcon /> },
  { id: 't2', name: 'Herramienta: calculate_sum', description: 'Calcula la suma de dos números.', type: ComponentType.TOOLS, icon: <ToolIcon /> },
];

export const CORRECT_CONFIG = {
    model: 'm1',
    instruction: 'i1',
    tools: 't1'
};
