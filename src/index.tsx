import React, { useState } from 'react';
import { render, Box, Text, useApp } from 'ink';
import { ChatPanel } from './components/ChatPanel.js';
import { SessionList } from './components/SessionList.js';
import { ModelPicker } from './components/ModelPicker.js';
import { Footer } from './components/Footer.js';
import { HelpOverlay } from './components/HelpOverlay.js';
import { useKeyboard } from './hooks/useKeyboard.js';
import type { AppState } from './types.js';

const INITIAL_STATE: AppState = {
  activePanel: 'chat-main',
  activeSessionIndex: 0,
  activeModelIndex: 0,
  selectedModelIndex: 0,
  showHelp: false,
  sessions: [
    {
      id: 'main',
      name: 'main',
      model: 'claude-sonnet-4-6',
      messages: [
        { role: 'assistant', content: 'hey — magerbot online. what are we shipping today?' },
        { role: 'user', content: 'build me a fire TUI for openclaw' },
        { role: 'assistant', content: 'on it. ink + react in the terminal. multi-panel, model picker, the works. let\'s go.' },
        { role: 'user', content: 'can we do 4 panels?' },
        { role: 'assistant', content: 'already done. tab cycles focus. arrows navigate. this is it.' },
      ],
    },
    {
      id: 'genny',
      name: 'genny',
      model: 'claude-sonnet-4-6',
      messages: [
        { role: 'assistant', content: '🌿 genny here. thinking in decades. how can I help?' },
        { role: 'user', content: 'japan trip planning?' },
        { role: 'assistant', content: 'on it. 2 months out. flights, neighborhoods, itinerary. let\'s build the perfect trip.' },
      ],
    },
    {
      id: 'scratch',
      name: 'scratch',
      model: 'gpt-4o',
      messages: [
        { role: 'assistant', content: 'scratch session ready. fire away.' },
      ],
    },
  ],
  models: [
    { id: 'claude-sonnet-4-6', label: 'claude-sonnet-4-6', isDefault: true },
    { id: 'claude-opus-4-6', label: 'claude-opus-4-6' },
    { id: 'gpt-4o', label: 'gpt-4o' },
    { id: 'moonshot/kimi-k2.5', label: 'kimi-k2.5' },
  ],
};

function App() {
  const { exit } = useApp();
  const [state, setState] = useState<AppState>(INITIAL_STATE);

  useKeyboard({ state, setState, onQuit: exit });

  const mainSession = state.sessions[0];
  const secondarySession = state.sessions[1] ?? state.sessions[0];

  // Panel sizing — approximate column split
  const leftW = 55;
  const rightW = 45;
  const topH = 20;
  const botH = 12;

  return (
    <Box flexDirection="column">
      {/* Top row */}
      <Box flexDirection="row">
        <ChatPanel
          session={mainSession}
          label="◈ Chat"
          borderColor="cyan"
          isActive={state.activePanel === 'chat-main'}
          width={leftW}
          height={topH}
        />
        <ChatPanel
          session={secondarySession}
          label="◈ Chat"
          borderColor="green"
          isActive={state.activePanel === 'chat-secondary'}
          width={rightW}
          height={topH}
        />
      </Box>

      {/* Bottom row */}
      <Box flexDirection="row">
        <SessionList
          sessions={state.sessions}
          activeIndex={state.activeSessionIndex}
          isActive={state.activePanel === 'sessions'}
          width={leftW}
          height={botH}
        />
        <ModelPicker
          models={state.models}
          activeIndex={state.activeModelIndex}
          selectedIndex={state.selectedModelIndex}
          isActive={state.activePanel === 'models'}
          width={rightW}
          height={botH}
        />
      </Box>

      {/* Footer */}
      <Footer activePanel={state.activePanel} />

      {/* Help overlay */}
      {state.showHelp && (
        <Box position="absolute" marginLeft={10} marginTop={4}>
          <HelpOverlay />
        </Box>
      )}
    </Box>
  );
}

render(<App />);
