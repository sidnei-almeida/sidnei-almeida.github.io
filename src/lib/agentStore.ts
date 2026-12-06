import { useSyncExternalStore } from 'react';
import agentConfig from '../data/agent.json';

/** Endpoint written by scripts/setup-groq-agent.sh; empty until the agent is deployed. */
export const AGENT_ENDPOINT: string = agentConfig.endpoint;

export function hasAgent(): boolean {
  return AGENT_ENDPOINT.length > 0;
}

// Open/closed state shared by the floating launcher and anything that opens it.
// A link with ?assistente (or ?assistant) opens the chat on arrival, handy to share.
let open =
  typeof window !== 'undefined' && /[?&](assistente|assistant|asistente)\b/.test(window.location.search);
const listeners = new Set<() => void>();

function setOpen(next: boolean) {
  open = next;
  listeners.forEach((listener) => listener());
}

export const openAgent = () => setOpen(true);
export const closeAgent = () => setOpen(false);
export const toggleAgent = () => setOpen(!open);

export function useAgentOpen(): boolean {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => open,
  );
}
