import React from 'react';
import { Box, Text } from 'ink';
import type { Session } from '../types.js';

interface ChatPanelProps {
  session: Session;
  label: string;
  borderColor: string;
  isActive: boolean;
  width: number;
  height: number;
}

export function ChatPanel({ session, label, borderColor, isActive, width, height }: ChatPanelProps) {
  const visibleMessages = session.messages.slice(-6);

  return (
    <Box
      borderStyle="round"
      borderColor={isActive ? 'white' : borderColor}
      flexDirection="column"
      width={width}
      height={height}
      paddingX={1}
    >
      {/* Header */}
      <Box marginBottom={1}>
        <Text bold color={borderColor}>{label} </Text>
        <Text dimColor>#{session.name} </Text>
        <Text color="gray">· {session.model}</Text>
      </Box>

      {/* Messages */}
      <Box flexDirection="column" flexGrow={1}>
        {visibleMessages.map((msg, i) => (
          <Box key={i} flexDirection="column" marginBottom={1}>
            <Text bold color={msg.role === 'user' ? 'cyan' : 'green'}>
              {msg.role === 'user' ? '▶ you' : '◆ ai '}
            </Text>
            <Text wrap="wrap" color={msg.role === 'user' ? 'cyanBright' : 'white'}>
              {msg.content}
            </Text>
          </Box>
        ))}
      </Box>

      {/* Input hint */}
      <Box borderStyle="single" borderColor="gray" paddingX={1}>
        <Text dimColor>type to chat · Enter to send</Text>
      </Box>
    </Box>
  );
}
