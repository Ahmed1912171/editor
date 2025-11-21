import { useTheme } from '@/contexts/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import { Image, Platform, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { ColorPickerModal } from '../ColorPickerModal';

export function HeaderEditor() {
  const { theme, updateSettings } = useTheme();
  const header = theme.settings.header;
  const [isExpanded, setIsExpanded] = useState(false);
  const [colorPickerVisible, setColorPickerVisible] = useState(false);
  const [colorPickerType, setColorPickerType] = useState<'backgroundColor' | 'textColor' | null>(null);

  const handleChange = (updates: Partial<typeof header>) => {
    updateSettings({
      header: {
        ...header,
        ...updates,
      },
    });
  };

  const handleTextPress = () => {
    setIsExpanded(!isExpanded);
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      alert('Sorry, we need camera roll permissions!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: 'images',
      allowsEditing: false, // Allow any image without forced cropping
      quality: 0.8, // 80% quality - reduces file size while maintaining good visual quality
      // Note: Large images are automatically constrained by maxWidth/maxHeight in styles
      // and resizeMode: 'contain' ensures proper scaling without distortion
    });

    if (!result.canceled && result.assets && result.assets[0]) {
      const imageUri = result.assets[0].uri;
      
      // Ensure we have a valid URI
      if (imageUri) {
        // Update immediately to show preview
        // The Image component with resizeMode: 'contain' and max dimensions
        // will automatically scale down large images to fit within bounds
        handleChange({ logo: imageUri });
      } else {
        alert('Failed to get image URI. Please try again.');
      }
    }
  };

  const LayoutOption = ({ 
    layout, 
    label,
    onSelect 
  }: { 
    layout: { logoPos: "left" | "center" | "right", menuPos: "left" | "center" | "right" };
    label: string;
    onSelect: () => void;
  }) => {
    const isCurrentLayout = 
      header.logoPosition === layout.logoPos && 
      header.menuPosition === layout.menuPos;

    return (
      <TouchableOpacity
        style={[
          styles.layoutOption,
          isCurrentLayout && styles.layoutOptionSelected,
        ]}
        onPress={onSelect}
        activeOpacity={0.7}
      >
        <Text style={[
          styles.layoutOptionText,
          isCurrentLayout && styles.layoutOptionTextSelected,
        ]}>
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View>
      <View style={styles.inputGroup} pointerEvents="box-none">
        <TouchableOpacity 
          style={styles.labelContainer}
          onPress={handleTextPress}
          activeOpacity={0.7}
        >
          <Text style={styles.label}>Header</Text>
        </TouchableOpacity>
      </View>

      {isExpanded && (
        <>
          {/* Layout Options */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Layout</Text>
            <View style={styles.layoutGrid}>
              {/* Header 1 - Logo Left, Menu Right */}
              <LayoutOption
                layout={{ logoPos: 'left', menuPos: 'right' }}
                label="Header 1"
                onSelect={() => handleChange({ logoPosition: 'left', menuPosition: 'right' })}
              />
              
              {/* Header 2 - Logo Center, Menu Right */}
              <LayoutOption
                layout={{ logoPos: 'center', menuPos: 'right' }}
                label="Header 2"
                onSelect={() => handleChange({ logoPosition: 'center', menuPosition: 'right' })}
              />
              
              {/* Header 3 - Logo Right, Menu Left */}
              <LayoutOption
                layout={{ logoPos: 'right', menuPos: 'left' }}
                label="Header 3"
                onSelect={() => handleChange({ logoPosition: 'right', menuPosition: 'left' })}
              />
            </View>
          </View>

          {/* Stacked Option */}
          <View style={styles.inputGroup}>
            <View style={styles.switchRow}>
              <Text style={styles.label}>Stacked Header</Text>
              <Switch
                value={header.stacked}
                onValueChange={(value) => handleChange({ stacked: value })}
                trackColor={{ false: '#d1d5db', true: '#0066cc' }}
                thumbColor="#ffffff"
              />
            </View>
          </View>

          {/* Sticky Option */}
          <View style={styles.inputGroup}>
            <View style={styles.switchRow}>
              <Text style={styles.label}>Sticky Header</Text>
              <Switch
                value={header.sticky}
                onValueChange={(value) => handleChange({ sticky: value })}
                trackColor={{ false: '#d1d5db', true: '#0066cc' }}
                thumbColor="#ffffff"
              />
            </View>
          </View>

          {/* Search Option */}
          <View style={styles.inputGroup}>
            <View style={styles.switchRow}>
              <Text style={styles.label}>Search</Text>
              <Switch
                value={header.showSearch}
                onValueChange={(value) => handleChange({ showSearch: value })}
                trackColor={{ false: '#d1d5db', true: '#0066cc' }}
                thumbColor="#ffffff"
              />
            </View>
          </View>

          {/* Cart Option */}
          <View style={styles.inputGroup}>
            <View style={styles.switchRow}>
              <Text style={styles.label}>Cart</Text>
              <Switch
                value={header.showCart}
                onValueChange={(value) => handleChange({ showCart: value })}
                trackColor={{ false: '#d1d5db', true: '#0066cc' }}
                thumbColor="#ffffff"
              />
            </View>
          </View>

          {/* Logo Text */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Logo Text</Text>
            <TextInput
              style={styles.input}
              value={header.logoText}
              onChangeText={(value) => handleChange({ logoText: value })}
              placeholder="Enter logo text (e.g., Your Brand)"
              placeholderTextColor="#9ca3af"
            />
            <Text style={styles.helperText}>Leave empty if using an image logo</Text>
          </View>

          {/* Logo Image Upload */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Logo Image</Text>
            <TouchableOpacity style={styles.uploadButton} onPress={pickImage} activeOpacity={0.7}>
              {header.logo ? (
                <View style={styles.logoPreviewContainer}>
                  <Image 
                    source={{ uri: header.logo }} 
                    style={styles.logoPreview} 
                    resizeMode="contain"
                    onError={(error) => {
                      console.error('Image load error:', error);
                      alert('Failed to load image. Please try uploading again.');
                    }}
                    onLoad={() => {
                      console.log('Image loaded successfully:', header.logo);
                    }}
                  />
                  <TouchableOpacity
                    style={styles.removeLogoButton}
                    onPress={(e) => {
                      e.stopPropagation();
                      handleChange({ logo: '' });
                    }}
                  >
                    <Ionicons name="close-circle" size={24} color="#ef4444" />
                  </TouchableOpacity>
                </View>
              ) : (
                <View style={styles.uploadPlaceholder}>
                  <Ionicons name="image-outline" size={24} color="#9ca3af" />
                  <Text style={styles.uploadText}>Upload Logo Image</Text>
                </View>
              )}
            </TouchableOpacity>
            <Text style={styles.helperText}>Leave empty if using text logo</Text>
          </View>

          {/* Logo Size */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Logo Size</Text>
            <View style={styles.sizeInputRow}>
              <TextInput
                style={[styles.input, styles.sizeInput]}
                value={header.logoSize?.toString() || '32'}
                onChangeText={(value) => {
                  const numValue = parseInt(value) || 32;
                  const clampedValue = Math.max(16, Math.min(120, numValue)); // Min: 16px, Max: 120px
                  handleChange({ logoSize: clampedValue });
                }}
                placeholder="32"
                placeholderTextColor="#9ca3af"
                keyboardType="numeric"
              />
              <Text style={styles.sizeUnit}>px</Text>
              <View style={styles.sizeButtons}>
                <TouchableOpacity
                  style={styles.sizeButton}
                  onPress={() => {
                    const currentSize = header.logoSize || 32;
                    const newSize = Math.max(16, currentSize - 4);
                    handleChange({ logoSize: newSize });
                  }}
                >
                  <Ionicons name="remove" size={16} color="#374151" />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.sizeButton}
                  onPress={() => {
                    const currentSize = header.logoSize || 32;
                    const newSize = Math.min(120, currentSize + 4);
                    handleChange({ logoSize: newSize });
                  }}
                >
                  <Ionicons name="add" size={16} color="#374151" />
                </TouchableOpacity>
              </View>
            </View>
            <Text style={styles.helperText}>Size: 16px - 120px</Text>
          </View>

          {/* Menu Items */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Menu Items</Text>
            <TextInput
              style={styles.input}
              value={header.menuItems}
              onChangeText={(value) => handleChange({ menuItems: value })}
              placeholder="Home, Shop, About, Contact"
              placeholderTextColor="#9ca3af"
            />
          </View>

          {/* Background Color */}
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
                    { backgroundColor: header.backgroundColor },
                    { borderColor: header.backgroundColor === '#ffffff' ? '#e1e4e8' : 'transparent' },
                  ]}
                />
              </TouchableOpacity>
              <TextInput
                style={styles.input}
                value={header.backgroundColor}
                onChangeText={(value) => handleChange({ backgroundColor: value })}
                placeholder="#ffffff"
                placeholderTextColor="#9ca3af"
                autoCapitalize="none"
              />
            </View>
          </View>

          {/* Text Color */}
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
                    { backgroundColor: header.textColor },
                    { borderColor: header.textColor === '#ffffff' ? '#e1e4e8' : 'transparent' },
                  ]}
                />
              </TouchableOpacity>
              <TextInput
                style={styles.input}
                value={header.textColor}
                onChangeText={(value) => handleChange({ textColor: value })}
                placeholder="#000000"
                placeholderTextColor="#9ca3af"
                autoCapitalize="none"
              />
            </View>
          </View>
          
          <ColorPickerModal
            visible={colorPickerVisible}
            color={colorPickerType === 'backgroundColor' ? header.backgroundColor : header.textColor}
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
  layoutGrid: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  layoutOption: {
    flex: 1,
    minHeight: 40,
    borderWidth: 1,
    borderColor: '#e1e4e8',
    borderRadius: 6,
    backgroundColor: '#ffffff',
    paddingVertical: 8,
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  layoutOptionSelected: {
    borderColor: '#0066cc',
    backgroundColor: '#f0f7ff',
  },
  layoutOptionText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1f2937',
  },
  layoutOptionTextSelected: {
    color: '#0066cc',
    fontWeight: '600',
  },
  uploadButton: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderStyle: 'dashed',
    borderRadius: 6,
    minHeight: 80,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
  },
  uploadPlaceholder: {
    alignItems: 'center',
    gap: 8,
  },
  uploadText: {
    fontSize: 12,
    color: '#9ca3af',
  },
  logoPreviewContainer: {
    width: '100%',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoPreview: {
    width: '100%',
    maxWidth: 400, // Maximum width - prevents oversized images from breaking layout
    height: 80,
    maxHeight: 120, // Maximum height - large images will scale down proportionally
    // resizeMode is applied on Image component, not in styles
  },
  helperText: {
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 4,
  },
  sizeInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sizeInput: {
    flex: 1,
    maxWidth: 100,
  },
  sizeUnit: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  sizeButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 6,
    padding: 2,
  },
  sizeButton: {
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 32,
    minHeight: 32,
  },
  removeLogoButton: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 2,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
});

