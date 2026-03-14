import { useInput } from 'ink';
import type { AppState, PanelId } from '../types.js';

const PANEL_ORDER: PanelId[] = ['chat-main', 'chat-secondary', 'sessions', 'models'];

interface UseKeyboardProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  onQuit: () => void;
}

export function useKeyboard({ state, setState, onQuit }: UseKeyboardProps) {
  useInput((input, key) => {
    if (state.showHelp) {
      if (input === '?' || key.escape) {
        setState(s => ({ ...s, showHelp: false }));
      }
      return;
    }

    // Tab: cycle panels
    if (key.tab) {
      const idx = PANEL_ORDER.indexOf(state.activePanel);
      const next = PANEL_ORDER[(idx + 1) % PANEL_ORDER.length];
      setState(s => ({ ...s, activePanel: next }));
      return;
    }

    // Q: quit
    if (input === 'q' || input === 'Q') {
      onQuit();
      return;
    }

    // ?: help
    if (input === '?') {
      setState(s => ({ ...s, showHelp: true }));
      return;
    }

    // N: new session
    if (input === 'n' || input === 'N') {
      setState(s => {
        const newSession = {
          id: `session-${Date.now()}`,
          name: `session-${s.sessions.length + 1}`,
          model: s.models[s.selectedModelIndex].id,
          messages: [{ role: 'assistant' as const, content: 'New session started. What are we building?' }],
        };
        return { ...s, sessions: [...s.sessions, newSession] };
      });
      return;
    }

    // Arrow keys: navigate within panel
    if (key.upArrow || key.downArrow) {
      if (state.activePanel === 'sessions') {
        setState(s => {
          const delta = key.upArrow ? -1 : 1;
          const next = Math.max(0, Math.min(s.sessions.length - 1, s.activeSessionIndex + delta));
          return { ...s, activeSessionIndex: next };
        });
      }
      if (state.activePanel === 'models') {
        setState(s => {
          const delta = key.upArrow ? -1 : 1;
          const next = Math.max(0, Math.min(s.models.length - 1, s.activeModelIndex + delta));
          return { ...s, activeModelIndex: next };
        });
      }
    }

    // Enter: confirm selection
    if (key.return) {
      if (state.activePanel === 'models') {
        setState(s => ({ ...s, selectedModelIndex: s.activeModelIndex }));
      }
    }
  });
}
