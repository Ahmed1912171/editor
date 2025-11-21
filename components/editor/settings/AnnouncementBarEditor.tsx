import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Switch, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/contexts/ThemeContext';
import { ColorPickerModal } from '../ColorPickerModal';

export function AnnouncementBarEditor() {
  const { theme, updateSettings } = useTheme();
  const announcementBar = theme.settings.announcementBar;
  const [isExpanded, setIsExpanded] = useState(false);
  const [colorPickerVisible, setColorPickerVisible] = useState(false);
  const [colorPickerType, setColorPickerType] = useState<'backgroundColor' | 'textColor' | null>(null);

  const handleChange = (updates: Partial<typeof announcementBar>) => {
    updateSettings({
      announcementBar: {
        ...announcementBar,
        ...updates,
      },
    });
  };

  const handleTogglePress = (value: boolean) => {
    handleChange({ enabled: value });
  };

  const handleTextPress = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <View>
      <View style={styles.inputGroup} pointerEvents="box-none">
        <View style={styles.switchRow}>
          <TouchableOpacity 
            style={styles.labelContainer}
            onPress={handleTextPress}
            activeOpacity={0.7}
          >
            <Text style={styles.label}>Announcement Bar</Text>
          </TouchableOpacity>
          <View style={styles.switchContainer} pointerEvents="auto">
            <Switch
              value={announcementBar.enabled}
              onValueChange={handleTogglePress}
              trackColor={{ false: '#d1d5db', true: '#0066cc' }}
              thumbColor="#ffffff"
            />
          </View>
        </View>
      </View>

      {isExpanded && announcementBar.enabled && (
        <>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Message</Text>
            <TextInput
              style={styles.input}
              value={announcementBar.message}
              onChangeText={(value) => handleChange({ message: value })}
              placeholder="Free shipping on orders over $50"
              placeholderTextColor="#9ca3af"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Link</Text>
            <TextInput
              style={styles.input}
              value={announcementBar.link}
              onChangeText={(value) => handleChange({ link: value })}
              placeholder="/collections/all"
              placeholderTextColor="#9ca3af"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Link Text</Text>
            <TextInput
              style={styles.input}
              value={announcementBar.linkText}
              onChangeText={(value) => handleChange({ linkText: value })}
              placeholder="Shop Now"
              placeholderTextColor="#9ca3af"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Background Color</Text>
            <View style={styles.colorInputRow}>
              <TouchableOpacity
                onPress={() => {
                  setColorPickerType('backgroundColor');
                  setColorPickerVisible(true);
                }}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.colorPreview,
                    { backgroundColor: announcementBar.backgroundColor },
                    { borderColor: announcementBar.backgroundColor === '#ffffff' ? '#e1e4e8' : 'transparent' },
                  ]}
                />
              </TouchableOpacity>
              <TextInput
                style={styles.input}
                value={announcementBar.backgroundColor}
                onChangeText={(value) => handleChange({ backgroundColor: value })}
                placeholder="#000000"
                placeholderTextColor="#9ca3af"
                autoCapitalize="none"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Text Color</Text>
            <View style={styles.colorInputRow}>
              <TouchableOpacity
                onPress={() => {
                  setColorPickerType('textColor');
                  setColorPickerVisible(true);
                }}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.colorPreview,
                    { backgroundColor: announcementBar.textColor },
                    { borderColor: announcementBar.textColor === '#ffffff' ? '#e1e4e8' : 'transparent' },
                  ]}
                />
              </TouchableOpacity>
              <TextInput
                style={styles.input}
                value={announcementBar.textColor}
                onChangeText={(value) => handleChange({ textColor: value })}
                placeholder="#ffffff"
                placeholderTextColor="#9ca3af"
                autoCapitalize="none"
              />
            </View>
          </View>
          
          <ColorPickerModal
            visible={colorPickerVisible}
            color={colorPickerType === 'backgroundColor' ? announcementBar.backgroundColor : announcementBar.textColor}
            onColorChange={(color) => {
              if (colorPickerType === 'backgroundColor') {
                handleChange({ backgroundColor: color });
              } else if (colorPickerType === 'textColor') {
                handleChange({ textColor: color });
              }
            }}
            onClose={() => {
              setColorPickerVisible(false);
              setColorPickerType(null);
            }}
            title={colorPickerType === 'backgroundColor' ? 'Background Color' : 'Text Color'}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  inputGroup: {
    gap: 8,
    marginBottom: 16,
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
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  switchContainer: {
    transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }],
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
});

