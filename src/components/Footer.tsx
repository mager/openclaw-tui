import React from 'react';
import { Box, Text } from 'ink';
import type { PanelId } from '../types.js';

interface FooterProps {
  activePanel: PanelId;
}

const PANEL_LABELS: Record<PanelId, string> = {
  'chat-main': 'CHAT:MAIN',
  'chat-secondary': 'CHAT:2ND',
  'sessions': 'SESSIONS',
  'models': 'MODELS',
};

const BINDINGS = [
  ['Tab', 'cycle panels'],
  ['↑↓', 'navigate'],
  ['Enter', 'select'],
  ['N', 'new session'],
  ['?', 'help'],
  ['Q', 'quit'],
];

export function Footer({ activePanel }: FooterProps) {
  return (
    <Box paddingX={1} borderStyle="single" borderColor="gray">
      <Box marginRight={2}>
        <Text bold color="cyanBright">⚡ openclaw-tui</Text>
      </Box>
      <Box marginRight={2}>
        <Text color="gray">focus: </Text>
        <Text bold color="white">{PANEL_LABELS[activePanel]}</Text>
      </Box>
      <Box flexGrow={1} />
      {BINDINGS.map(([key, desc]) => (
        <Box key={key} marginLeft={2}>
          <Text bold color="yellow">{key}</Text>
          <Text dimColor> {desc}</Text>
        </Box>
      ))}
    </Box>
  );
}
