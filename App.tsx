
import React, { useState, useCallback } from 'react';
import { GoogleGenAI } from '@google/genai';
import { AgentPart, ComponentType, AgentConfig, GameState, Message } from './types';
import { AVAILABLE_PARTS, CORRECT_CONFIG } from './constants';
import AgentChassis from './components/AgentChassis';
import ComponentTray from './components/ComponentTray';
import Terminal from './components/Terminal';
import GameModal from './components/GameModal';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.INTRO);
  const [agentConfig, setAgentConfig] = useState<AgentConfig>({ model: null, instruction: null, tools: null });
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleDrop = useCallback((type: ComponentType, partId: string) => {
    const part = AVAILABLE_PARTS.find(p => p.id === partId);
    if (part && part.type === type) {
        setAgentConfig(prev => ({ ...prev, [type]: part }));
    }
  }, []);

  // FIX: Coerce the result to a boolean. The expression previously returned the last operand (an object), causing a type mismatch with the `isReady` prop which expects a boolean.
  const isAgentAssembled = !!(agentConfig.model && agentConfig.instruction && agentConfig.tools);

  const handleTestAgent = async (prompt: string) => {
    if (!isAgentAssembled) return;

    setMessages(prev => [...prev, { from: 'user', text: prompt }]);
    setIsLoading(true);
    setGameState(GameState.TESTING);

    const isCorrect = 
      agentConfig.model?.id === CORRECT_CONFIG.model &&
      agentConfig.instruction?.id === CORRECT_CONFIG.instruction &&
      agentConfig.tools?.id === CORRECT_CONFIG.tools;

    const getTimeForCity = (city: string) => {
        const cityLc = city.toLowerCase();
        let timeZone = '';
        if (cityLc.includes('new york')) timeZone = 'America/New_York';
        else if (cityLc.includes('parís') || cityLc.includes('paris')) timeZone = 'Europe/Paris';
        else if (cityLc.includes('tokio') || cityLc.includes('tokyo')) timeZone = 'Asia/Tokyo';
        
        if (!timeZone) return null;

        return new Date().toLocaleTimeString('es-ES', { timeZone, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    };

    const simulatedTime = getTimeForCity(prompt);

    const geminiPrompt = `
      Eres un simulador de un agente de IA para un juego educativo en español.
      El usuario ha construido un agente con estos componentes:
      - Modelo: "${agentConfig.model?.name}"
      - Instrucción: "${agentConfig.instruction?.description}"
      - Herramienta: "${agentConfig.tools?.name}" (descripción: ${agentConfig.tools?.description})

      La pregunta del usuario es: "${prompt}"

      Evalúa la configuración del agente y la pregunta.
      - Si el agente está configurado CORRECTAMENTE (modelo de IA, instrucción sobre la hora, herramienta para obtener la hora) Y la pregunta es sobre una ciudad que la herramienta conoce ("New York", "París", "Tokio"), responde exitosamente. La hora simulada en la ciudad es ${simulatedTime}. Tu respuesta debe ser amigable, en español, y mencionar que usaste la herramienta 'get_current_time'.
      - Si el agente tiene una herramienta INCORRECTA (ej. una calculadora), responde que no puede cumplir la petición y explica por qué la herramienta no es la adecuada.
      - Si la INSTRUCCIÓN es incorrecta (ej. ser un poeta), el agente debe actuar según esa instrucción y probablemente fallar en dar la hora.
      - Si la pregunta es sobre una ciudad que la herramienta NO conoce (ej. "Madrid"), el agente debe usar la herramienta y devolver el mensaje de error definido en la herramienta.
      - Si el MODELO es incorrecto (ej. un modelo simple), el agente puede dar una respuesta vaga o incorrecta.
      
      Genera SOLO la respuesta del agente, de forma concisa y clara.
    `;
    
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        // FIX: Updated model name to align with the latest recommended models.
        const response = await ai.models.generateContent({
            model: 'gemini-flash-lite-latest',
            contents: geminiPrompt,
        });

      const agentResponse = response.text;
      setMessages(prev => [...prev, { from: 'agent', text: agentResponse }]);

      const success = isCorrect && simulatedTime;
      setTimeout(() => {
        setGameState(success ? GameState.SUCCESS : GameState.FAILURE);
      }, 5000); // 2 second delay

    } catch (error) {
      console.error("Error calling Gemini API:", error);
      const errorMessage = "Hubo un error de conexión con mi cerebro (API). Por favor, intenta de nuevo.";
      setMessages(prev => [...prev, { from: 'agent', text: errorMessage }]);
      setTimeout(() => {
        setGameState(GameState.FAILURE);
      }, 5000); // 2 second delay
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setAgentConfig({ model: null, instruction: null, tools: null });
    setMessages([]);
    setGameState(GameState.BUILDING);
  };
  
  const handleStart = () => {
     setMessages([{
      from: 'system',
      text: 'Bienvenido, Ingeniero/a. Tu misión es construir un "Agente Reloj". Arrastra los componentes correctos al chasis del agente para darle la habilidad de decir la hora.'
    }]);
    setGameState(GameState.BUILDING);
  }

  return (
    <div className="bg-[#0a0a0f] min-h-screen text-gray-200 p-4 sm:p-8 flex flex-col items-center">
      {gameState === GameState.INTRO && <GameModal onStart={handleStart} />}
      
      <main className={`w-full max-w-7xl mx-auto transition-opacity duration-500 ${gameState === GameState.INTRO ? 'opacity-0' : 'opacity-100'}`}>
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-orbitron font-bold text-cyan-400 tracking-widest">
            AGENT BUILDER
          </h1>
          <p className="text-gray-400 text-lg mt-2">Misión: Construir un Agente Reloj</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <AgentChassis config={agentConfig} onDrop={handleDrop} />
          </div>
          <div>
            <ComponentTray parts={AVAILABLE_PARTS} />
          </div>
        </div>

        <div className="mt-8">
          <Terminal 
            messages={messages} 
            onSubmit={handleTestAgent} 
            isReady={isAgentAssembled} 
            isLoading={isLoading}
          />
        </div>

        {(gameState === GameState.SUCCESS || gameState === GameState.FAILURE) && (
           <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
                <div className={`text-center p-8 rounded-lg shadow-2xl border-2 ${gameState === GameState.SUCCESS ? 'border-green-500 bg-gray-900' : 'border-red-500 bg-gray-900'}`}>
                    <h2 className={`text-3xl font-bold mb-4 ${gameState === GameState.SUCCESS ? 'text-green-400' : 'text-red-400'}`}>
                        {gameState === GameState.SUCCESS ? '¡Misión Cumplida!' : '¡Fallo en la Simulación!'}
                    </h2>
                    <p className="mb-6 max-w-md">
                        {gameState === GameState.SUCCESS 
                            ? 'Has ensamblado correctamente el agente. ¡Ahora puede informar la hora usando sus herramientas!' 
                            : 'La configuración del agente no es la correcta para esta tarea. Revisa los componentes y su lógica.'}
                    </p>
                    <button 
                        onClick={handleReset} 
                        className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-6 rounded-lg transition-transform transform hover:scale-105"
                    >
                        Construir Otro Agente
                    </button>
                </div>
            </div>
        )}
      </main>
    </div>
  );
};

export default App;