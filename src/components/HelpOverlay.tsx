import React from 'react';
import { Box, Text } from 'ink';

export function HelpOverlay() {
  const sections = [
    {
      title: 'Navigation',
      bindings: [
        ['Tab', 'Cycle focus between panels'],
        ['↑ / ↓', 'Move within focused panel'],
        ['Enter', 'Confirm selection'],
      ],
    },
    {
      title: 'Sessions',
      bindings: [
        ['N', 'Create a new session'],
        ['Enter (in Sessions)', 'Switch active session'],
      ],
    },
    {
      title: 'Models',
      bindings: [
        ['Enter (in Models)', 'Select model for active session'],
        ['M', 'Jump to model picker'],
      ],
    },
    {
      title: 'Global',
      bindings: [
        ['?', 'Toggle this help overlay'],
        ['Esc', 'Close overlay / cancel'],
        ['Q', 'Quit openclaw-tui'],
      ],
    },
  ];

  return (
    <Box
      borderStyle="double"
      borderColor="cyanBright"
      flexDirection="column"
      padding={2}
      width={60}
    >
      <Box marginBottom={1} justifyContent="center">
        <Text bold color="cyanBright">⚡ openclaw-tui — Help</Text>
      </Box>

      {sections.map(section => (
        <Box key={section.title} flexDirection="column" marginBottom={1}>
          <Text bold color="yellow">{section.title}</Text>
          {section.bindings.map(([key, desc]) => (
            <Box key={key} paddingLeft={1}>
              <Box width={24}>
                <Text bold color="white">{key}</Text>
              </Box>
              <Text dimColor>{desc}</Text>
            </Box>
          ))}
        </Box>
      ))}

      <Box marginTop={1} justifyContent="center">
        <Text dimColor>Press ? or Esc to close</Text>
      </Box>
    </Box>
  );
}
