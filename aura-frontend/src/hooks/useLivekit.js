import { useEffect, useRef, useState, useCallback } from 'react';
import {
  Room,
  RoomEvent,
  Track,
  ConnectionState,
} from 'livekit-client';

const LIVEKIT_URL      = import.meta.env.VITE_LIVEKIT_URL;
const TOKEN_ENDPOINT   = import.meta.env.VITE_LIVEKIT_TOKEN_ENDPOINT;
const ROOM_NAME        = import.meta.env.VITE_LIVEKIT_ROOM || 'aura-room';

export function useLiveKit({ onAgentAudioStream, onTranscript } = {}) {
  const roomRef = useRef(null);

  const [connectionState, setConnectionState] = useState('disconnected');
  // 'disconnected' | 'connecting' | 'connected' | 'error'

  const [transcript, setTranscript] = useState('');

  // ── connect ──────────────────────────────────────────────
  const connect = useCallback(async () => {
    if (roomRef.current) return;

    setConnectionState('connecting');

    try {
      // 1. pega token do token_server.py
      const res = await fetch(`${TOKEN_ENDPOINT}?room=${ROOM_NAME}`);
      if (!res.ok) throw new Error(`Token fetch failed: ${res.status}`);
      const { token } = await res.json();

      // 2. cria e conecta room
      const room = new Room();
      roomRef.current = room;

      // 3. eventos de estado
      room.on(RoomEvent.ConnectionStateChanged, (state) => {
        setConnectionState(state === ConnectionState.Connected ? 'connected' : state);
      });

      room.on(RoomEvent.Disconnected, () => {
        setConnectionState('disconnected');
        roomRef.current = null;
      });

      // 4. quando agente publicar áudio — conecta ao visualizador
      room.on(RoomEvent.TrackSubscribed, (track, _pub, participant) => {
        if (
          track.kind === Track.Kind.Audio &&
          participant.isAgent
        ) {
          const stream = new MediaStream([track.mediaStreamTrack]);
          onAgentAudioStream?.(stream);
        }
      });

      // 5. transcrição via data channel (se o agente enviar)
      room.on(RoomEvent.DataReceived, (payload) => {
        try {
          const data = JSON.parse(new TextDecoder().decode(payload));
          if (data.type === 'transcript' && data.text) {
            setTranscript(data.text);
            onTranscript?.(data.text);
          }
        } catch { /* ignora payloads que não são JSON */ }
      });

      await room.connect(LIVEKIT_URL, token, {
        autoSubscribe: true,
      });

    } catch (err) {
      console.error('[AURA] Erro ao conectar LiveKit:', err);
      setConnectionState('error');
      roomRef.current = null;
    }
  }, [onAgentAudioStream, onTranscript]);

  // ── disconnect ───────────────────────────────────────────
  const disconnect = useCallback(async () => {
    if (roomRef.current) {
      await roomRef.current.disconnect();
      roomRef.current = null;
    }
    setConnectionState('disconnected');
  }, []);

  // cleanup ao desmontar
  useEffect(() => {
    return () => { roomRef.current?.disconnect(); };
  }, []);

  return { connectionState, transcript, connect, disconnect };
}