import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { ColorPickerModal } from '../ColorPickerModal';

export function ColorsEditor() {
  const { theme, updateColors } = useTheme();
  const colors = theme.settings.colors;
  const [colorPickerVisible, setColorPickerVisible] = useState(false);
  const [colorPickerKey, setColorPickerKey] = useState<keyof typeof colors | null>(null);

  const handleColorChange = (key: keyof typeof colors, value: string) => {
    updateColors({ [key]: value });
  };

  const colorInputs: Array<{ key: keyof typeof colors; label: string }> = [
    { key: 'primary', label: 'Primary' },
    { key: 'secondary', label: 'Secondary' },
    { key: 'background', label: 'Background' },
    { key: 'text', label: 'Text' },
    { key: 'accent', label: 'Accent' },
  ];

  return (
    <View>
      <Text style={styles.sectionTitle}>Colors</Text>
      <Text style={styles.sectionDescription}>Set your store's color palette</Text>
      
      <View style={styles.inputsContainer}>
        {colorInputs.map(({ key, label }) => (
          <View key={key} style={styles.inputGroup}>
            <Text style={styles.label}>{label}</Text>
            <View style={styles.colorInputRow}>
              <TouchableOpacity
                onPress={() => {
                  setColorPickerKey(key);
                  setColorPickerVisible(true);
                }}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.colorPreview,
                    { backgroundColor: colors[key] },
                    { borderColor: colors[key] === '#ffffff' ? '#e1e4e8' : 'transparent' },
                  ]}
                />
              </TouchableOpacity>
              <TextInput
                style={styles.input}
                value={colors[key]}
                onChangeText={(value) => handleColorChange(key, value)}
                placeholder="#000000"
                placeholderTextColor="#9ca3af"
                autoCapitalize="none"
              />
            </View>
          </View>
        ))}
        
        <ColorPickerModal
          visible={colorPickerVisible}
          color={colorPickerKey ? colors[colorPickerKey] : '#000000'}
          onColorChange={(color) => {
            if (colorPickerKey) {
              handleColorChange(colorPickerKey, color);
            }
          }}
          onClose={() => {
            setColorPickerVisible(false);
            setColorPickerKey(null);
          }}
          title={colorPickerKey ? colorInputs.find(c => c.key === colorPickerKey)?.label || 'Select Color' : 'Select Color'}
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
  colorInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  colorPreview: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e1e4e8',
  },
  input: {
    flex: 1,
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

