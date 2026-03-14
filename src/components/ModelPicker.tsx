import React from 'react';
import { Box, Text } from 'ink';
import type { Model } from '../types.js';

interface ModelPickerProps {
  models: Model[];
  activeIndex: number;
  selectedIndex: number;
  isActive: boolean;
  width: number;
  height: number;
}

export function ModelPicker({ models, activeIndex, selectedIndex, isActive, width, height }: ModelPickerProps) {
  return (
    <Box
      borderStyle="round"
      borderColor={isActive ? 'white' : 'magenta'}
      flexDirection="column"
      width={width}
      height={height}
      paddingX={1}
    >
      <Box marginBottom={1}>
        <Text bold color="magenta">⬡ Model</Text>
      </Box>

      {models.map((model, i) => {
        const isHighlighted = i === activeIndex;
        const isSelected = i === selectedIndex;
        return (
          <Box key={model.id} paddingX={1} marginBottom={0}>
            <Text bold={isHighlighted} color={isHighlighted ? 'magentaBright' : 'gray'}>
              {isHighlighted ? '▶ ' : '  '}
            </Text>
            <Text bold={isSelected} color={isSelected ? 'white' : 'gray'}>
              {model.label}
            </Text>
            <Text color="magenta">
              {isSelected ? ' ✓' : ''}
              {model.isDefault && !isSelected ? ' ⭐' : ''}
            </Text>
          </Box>
        );
      })}

      <Box marginTop={1}>
        <Text dimColor>↑↓ navigate · Enter select</Text>
      </Box>
    </Box>
  );
}
