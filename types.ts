// FIX: Import React to make the JSX namespace available for JSX.Element.
import React from 'react';

export enum ComponentType {
  MODEL = 'model',
  INSTRUCTION = 'instruction',
  TOOLS = 'tools'
}

export interface AgentPart {
  id: string;
  name: string;
  description: string;
  type: ComponentType;
  icon: JSX.Element;
}

export interface AgentConfig {
  model: AgentPart | null;
  instruction: AgentPart | null;
  tools: AgentPart | null;
}

export enum GameState {
  INTRO = 'intro',
  BUILDING = 'building',
  TESTING = 'testing',
  SUCCESS = 'success',
  FAILURE = 'failure'
}

export interface Message {
  from: 'user' | 'agent' | 'system';
  text: string;
}