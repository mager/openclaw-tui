import React from 'react';
import { Box, Text } from 'ink';
import type { Session } from '../types.js';

interface SessionListProps {
  sessions: Session[];
  activeIndex: number;
  isActive: boolean;
  width: number;
  height: number;
}

export function SessionList({ sessions, activeIndex, isActive, width, height }: SessionListProps) {
  return (
    <Box
      borderStyle="round"
      borderColor={isActive ? 'white' : 'yellow'}
      flexDirection="column"
      width={width}
      height={height}
      paddingX={1}
    >
      <Box marginBottom={1}>
        <Text bold color="yellow">⬡ Sessions</Text>
      </Box>

      {sessions.map((session, i) => {
        const isCurrent = i === activeIndex;
        return (
          <Box key={session.id} paddingX={1} marginBottom={0}>
            <Text bold={isCurrent} color={isCurrent ? 'yellowBright' : 'gray'}>
              {isCurrent ? '▶ ' : '  '}
            </Text>
            <Text bold={isCurrent} color={isCurrent ? 'white' : 'gray'}>
              {session.name}
            </Text>
            <Text dimColor> · {session.model.split('/').pop()}</Text>
          </Box>
        );
      })}

      <Box marginTop={1}>
        <Text dimColor>↑↓ navigate · N new · Enter select</Text>
      </Box>
    </Box>
  );
}
