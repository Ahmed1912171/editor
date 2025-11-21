import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';

export function BorderRadiusEditor() {
  const { theme, updateBorderRadius } = useTheme();

  return (
    <View>
      <Text style={styles.sectionTitle}>Border Radius</Text>
      <Text style={styles.sectionDescription}>Set the default border radius</Text>
      
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Border Radius</Text>
        <TextInput
          style={styles.input}
          value={theme.settings.borderRadius}
          onChangeText={updateBorderRadius}
          placeholder="4px"
          placeholderTextColor="#9ca3af"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  sectionDescription: {
    fontSize: 13,
    color: '#6b7280',
    marginBottom: 20,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  input: {
    height: 40,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 0,
    fontSize: 14,
    color: '#1f2937',
    backgroundColor: '#ffffff',
  },
});

