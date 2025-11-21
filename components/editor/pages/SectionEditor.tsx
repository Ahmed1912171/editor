import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, Platform, TouchableOpacity } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import type { PageSection } from '@/types/theme';
import { ColorPickerModal } from '../ColorPickerModal';

interface SectionEditorProps {
  activePage: 'home' | 'collection' | 'product';
  sectionId: string;
  onClose: () => void;
}

export function SectionEditor({ activePage, sectionId, onClose }: SectionEditorProps) {
  const { theme, updatePageSection } = useTheme();
  const section = theme.pages[activePage].find((s) => s.id === sectionId);
  const [colorPickerVisible, setColorPickerVisible] = useState(false);
  const [colorPickerType, setColorPickerType] = useState<'backgroundColor' | 'textColor' | null>(null);

  if (!section) {
    return null;
  }

  const handleUpdate = (updates: Partial<PageSection>) => {
    updatePageSection(activePage, sectionId, updates);
  };

  const handleSettingChange = (key: string, value: any) => {
    handleUpdate({
      settings: {
        ...section.settings,
        [key]: value,
      },
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={true}
        nestedScrollEnabled={true}
        scrollEnabled={true}
        bounces={true}
      >
        {section.type === 'hero' && (
          <>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Title</Text>
              <TextInput
                style={styles.input}
                value={section.settings.title || ''}
                onChangeText={(value) => handleSettingChange('title', value)}
                placeholder="Welcome to Our Store"
                placeholderTextColor="#9ca3af"
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Subtitle</Text>
              <TextInput
                style={styles.input}
                value={section.settings.subtitle || ''}
                onChangeText={(value) => handleSettingChange('subtitle', value)}
                placeholder="Discover amazing products"
                placeholderTextColor="#9ca3af"
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>CTA Text</Text>
              <TextInput
                style={styles.input}
                value={section.settings.ctaText || ''}
                onChangeText={(value) => handleSettingChange('ctaText', value)}
                placeholder="Shop Now"
                placeholderTextColor="#9ca3af"
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>CTA Link</Text>
              <TextInput
                style={styles.input}
                value={section.settings.ctaLink || ''}
                onChangeText={(value) => handleSettingChange('ctaLink', value)}
                placeholder="/collections/all"
                placeholderTextColor="#9ca3af"
              />
            </View>
          </>
        )}

        {section.type === 'rich_text' && (
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Content</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={section.settings.content || ''}
              onChangeText={(value) => handleSettingChange('content', value)}
              placeholder="Enter rich text content..."
              placeholderTextColor="#9ca3af"
              multiline
              numberOfLines={6}
            />
          </View>
        )}

        {section.type === 'announcement_bar' && (
          <>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Message</Text>
              <TextInput
                style={styles.input}
                value={section.settings.message || ''}
                onChangeText={(value) => handleSettingChange('message', value)}
                placeholder="Free shipping on orders over $50"
                placeholderTextColor="#9ca3af"
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Link</Text>
              <TextInput
                style={styles.input}
                value={section.settings.link || ''}
                onChangeText={(value) => handleSettingChange('link', value)}
                placeholder="/collections/all"
                placeholderTextColor="#9ca3af"
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Link Text</Text>
              <TextInput
                style={styles.input}
                value={section.settings.linkText || ''}
                onChangeText={(value) => handleSettingChange('linkText', value)}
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
                      { backgroundColor: section.settings.backgroundColor || '#000000' },
                      { borderColor: (section.settings.backgroundColor || '#000000') === '#ffffff' ? '#e1e4e8' : 'transparent' },
                    ]}
                  />
                </TouchableOpacity>
                <TextInput
                  style={styles.input}
                  value={section.settings.backgroundColor || ''}
                  onChangeText={(value) => handleSettingChange('backgroundColor', value)}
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
                      { backgroundColor: section.settings.textColor || '#ffffff' },
                      { borderColor: (section.settings.textColor || '#ffffff') === '#ffffff' ? '#e1e4e8' : 'transparent' },
                    ]}
                  />
                </TouchableOpacity>
                <TextInput
                  style={styles.input}
                  value={section.settings.textColor || ''}
                  onChangeText={(value) => handleSettingChange('textColor', value)}
                  placeholder="#ffffff"
                  placeholderTextColor="#9ca3af"
                  autoCapitalize="none"
                />
              </View>
            </View>
            
            <ColorPickerModal
              visible={colorPickerVisible}
              color={colorPickerType === 'backgroundColor' ? (section.settings.backgroundColor || '#000000') : (section.settings.textColor || '#ffffff')}
              onColorChange={(color) => {
                if (colorPickerType === 'backgroundColor') {
                  handleSettingChange('backgroundColor', color);
                } else if (colorPickerType === 'textColor') {
                  handleSettingChange('textColor', color);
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

        {section.type === 'image_banner' && (
          <>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Image URL</Text>
              <TextInput
                style={styles.input}
                value={section.settings.image || ''}
                onChangeText={(value) => handleSettingChange('image', value)}
                placeholder="https://example.com/image.jpg"
                placeholderTextColor="#9ca3af"
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Link</Text>
              <TextInput
                style={styles.input}
                value={section.settings.link || ''}
                onChangeText={(value) => handleSettingChange('link', value)}
                placeholder="/collections/all"
                placeholderTextColor="#9ca3af"
              />
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: Platform.select({ ios: 20, android: 20 }),
  },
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
  textArea: {
    height: 120,
    paddingTop: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    textAlignVertical: 'top',
  },
});

