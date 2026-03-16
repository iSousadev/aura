import { useRef, useCallback } from 'react';
import { useLiveKit } from './hooks/useLiveKit';
import { useScreen }  from './hooks/useScreen';

import SplashScreen    from './components/SplashScreen';
import HomeIdle        from './components/HomeIdle';
import ListeningScreen from './components/ListeningScreen';
import EmergencyScreen from './components/EmergencyScreen';
import ResourcesScreen from './components/ResourcesScreen';

// ref para o RadialBars renderer — conecta o stream de áudio quando disponível
const radialBarsRef = { current: null };

export default function App() {
  const { screen, goTo } = useScreen('splash');

  // quando o agente publicar áudio, conecta ao visualizador
  const handleAgentAudioStream = useCallback((stream) => {
    radialBarsRef.current?.connectStream(stream);
  }, []);

  const { connectionState, transcript, connect, disconnect } = useLiveKit({
    onAgentAudioStream: handleAgentAudioStream,
  });

  // ── iniciar conversa ──
  const handleStartTalk = useCallback(async () => {
    goTo('listening');
    await connect();
  }, [connect, goTo]);

  // ── encerrar conversa ──
  const handleEndTalk = useCallback(async () => {
    await disconnect();
    goTo('home');
  }, [disconnect, goTo]);

  return (
    <>
      <SplashScreen
        onEnter={() => goTo('home')}
        onLearnMore={() => goTo('resources')}
      />

      <HomeIdle
        active={screen === 'home'}
        onStartTalk={handleStartTalk}
        onSupport={() => goTo('resources')}
      />

      <ListeningScreen
        active={screen === 'listening'}
        transcript={transcript}
        connectionState={connectionState}
        radialBarsRef={radialBarsRef}
        onEnd={handleEndTalk}
        onEmergency={() => goTo('emergency')}
      />

      <EmergencyScreen
        active={screen === 'emergency'}
        onBack={() => goTo('home')}
      />

      <ResourcesScreen
        active={screen === 'resources'}
        onHome={() => goTo('home')}
        onTalk={handleStartTalk}
      />
    </>
  );
}