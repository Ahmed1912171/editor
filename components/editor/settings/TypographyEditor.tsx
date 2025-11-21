import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';

export function TypographyEditor() {
  const { theme, updateTypography } = useTheme();
  const typography = theme.settings.typography;

  const handleChange = (key: keyof typeof typography, value: string) => {
    updateTypography({ [key]: value });
  };

  return (
    <View>
      <Text style={styles.sectionTitle}>Typography</Text>
      <Text style={styles.sectionDescription}>Configure fonts and text sizes</Text>
      
      <View style={styles.inputsContainer}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Base Font</Text>
          <TextInput
            style={styles.input}
            value={typography.baseFont}
            onChangeText={(value) => handleChange('baseFont', value)}
            placeholder="Inter, sans-serif"
            placeholderTextColor="#9ca3af"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Heading Font</Text>
          <TextInput
            style={styles.input}
            value={typography.headingFont}
            onChangeText={(value) => handleChange('headingFont', value)}
            placeholder="Inter, sans-serif"
            placeholderTextColor="#9ca3af"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Base Size</Text>
          <TextInput
            style={styles.input}
            value={typography.baseSize}
            onChangeText={(value) => handleChange('baseSize', value)}
            placeholder="16px"
            placeholderTextColor="#9ca3af"
          />
        </View>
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
  inputsContainer: {
    gap: 16,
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

