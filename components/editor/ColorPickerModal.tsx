import React, { useState, useRef } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  ScrollView,
  PanResponder,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

interface ColorPickerModalProps {
  visible: boolean;
  color: string;
  onColorChange: (color: string) => void;
  onClose: () => void;
  title?: string;
}

// Utility functions for color conversion
function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : { r: 0, g: 0, b: 0 };
}

function rgbToHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('');
}

function rgbToHsv(r: number, g: number, b: number): { h: number; s: number; v: number } {
  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const diff = max - min;

  let h = 0;
  if (diff !== 0) {
    if (max === r) {
      h = ((g - b) / diff) % 6;
    } else if (max === g) {
      h = (b - r) / diff + 2;
    } else {
      h = (r - g) / diff + 4;
    }
  }
  h = Math.round(h * 60);
  if (h < 0) h += 360;

  const s = max === 0 ? 0 : diff / max;
  const v = max;

  return {
    h: Math.round(h),
    s: Math.round(s * 100),
    v: Math.round(v * 100),
  };
}

function hsvToRgb(h: number, s: number, v: number): { r: number; g: number; b: number } {
  s /= 100;
  v /= 100;

  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;

  let r = 0,
    g = 0,
    b = 0;

  if (h >= 0 && h < 60) {
    r = c;
    g = x;
    b = 0;
  } else if (h >= 60 && h < 120) {
    r = x;
    g = c;
    b = 0;
  } else if (h >= 120 && h < 180) {
    r = 0;
    g = c;
    b = x;
  } else if (h >= 180 && h < 240) {
    r = 0;
    g = x;
    b = c;
  } else if (h >= 240 && h < 300) {
    r = x;
    g = 0;
    b = c;
  } else if (h >= 300 && h < 360) {
    r = c;
    g = 0;
    b = x;
  }

  r = Math.round((r + m) * 255);
  g = Math.round((g + m) * 255);
  b = Math.round((b + m) * 255);

  return { r, g, b };
}

// Comprehensive preset colors (more colors)
const PRESET_COLORS = [
  // Grays
  '#000000', '#1a1a1a', '#333333', '#4d4d4d', '#666666', '#808080', '#999999', '#b3b3b3', '#cccccc', '#e6e6e6', '#ffffff',
  // Reds
  '#ff0000', '#ff3333', '#ff6666', '#ff9999', '#ffcccc', '#cc0000', '#990000', '#660000', '#330000',
  // Oranges
  '#ff8000', '#ff9900', '#ffa500', '#ffb333', '#ffc066', '#cc6600', '#994d00', '#663300',
  // Yellows
  '#ffff00', '#ffff33', '#ffff66', '#ffff99', '#ffffcc', '#cccc00', '#999900', '#666600',
  // Greens
  '#00ff00', '#33ff33', '#66ff66', '#99ff99', '#ccffcc', '#00cc00', '#009900', '#006600', '#003300',
  // Cyans
  '#00ffff', '#33ffff', '#66ffff', '#99ffff', '#ccffff', '#00cccc', '#009999', '#006666',
  // Blues
  '#0000ff', '#3333ff', '#6666ff', '#9999ff', '#ccccff', '#0000cc', '#000099', '#000066', '#000033',
  // Purples
  '#8000ff', '#9900ff', '#b300ff', '#cc00ff', '#ff00ff', '#6600cc', '#4d0099', '#330066',
  // Pinks
  '#ff00cc', '#ff33cc', '#ff66cc', '#ff99cc', '#ffcccc', '#cc0099', '#990066',
  // Browns
  '#8b4513', '#a0522d', '#cd853f', '#deb887', '#f4a460', '#654321', '#4a2c2a',
];

export function ColorPickerModal({
  visible,
  color,
  onColorChange,
  onClose,
  title = 'Select Color',
}: ColorPickerModalProps) {
  const { width } = Dimensions.get('window');
  const paletteSize = Math.min(width - 64, 300);
  
  const [hexValue, setHexValue] = useState(color || '#000000');
  const [hsv, setHsv] = useState(() => {
    const rgb = hexToRgb(color || '#000000');
    return rgbToHsv(rgb.r, rgb.g, rgb.b);
  });

  const paletteRef = useRef<View>(null);
  const hueSliderRef = useRef<View>(null);
  const redSliderRef = useRef<View>(null);
  const greenSliderRef = useRef<View>(null);
  const blueSliderRef = useRef<View>(null);

  React.useEffect(() => {
    if (visible && color) {
      const rgb = hexToRgb(color);
      const newHsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
      setHsv(newHsv);
      setHexValue(color);
    }
  }, [color, visible]);

  const updateColor = (newHsv: { h: number; s: number; v: number }) => {
    setHsv(newHsv);
    const rgb = hsvToRgb(newHsv.h, newHsv.s, newHsv.v);
    const newHex = rgbToHex(rgb.r, rgb.g, rgb.b);
    setHexValue(newHex);
    onColorChange(newHex);
  };

  // Palette PanResponder (2D Saturation/Value picker)
  const palettePanResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: (evt) => {
      handlePaletteMove(evt.nativeEvent);
    },
    onPanResponderMove: (evt) => {
      handlePaletteMove(evt.nativeEvent);
    },
  });

  const handlePaletteMove = (evt: any) => {
    if (paletteRef.current) {
      paletteRef.current.measure((x, y, width, height, pageX, pageY) => {
        const touchX = evt.pageX - pageX;
        const touchY = evt.pageY - pageY;
        
        const s = Math.max(0, Math.min(100, (touchX / width) * 100));
        const v = Math.max(0, Math.min(100, 100 - (touchY / height) * 100));
        
        updateColor({ h: hsv.h, s, v });
      });
    }
  };

  // Hue Slider PanResponder
  const hueSliderPanResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: (evt) => {
      handleHueMove(evt.nativeEvent);
    },
    onPanResponderMove: (evt) => {
      handleHueMove(evt.nativeEvent);
    },
  });

  const handleHueMove = (evt: any) => {
    if (hueSliderRef.current) {
      hueSliderRef.current.measure((x, y, width, height, pageX, pageY) => {
        const touchX = evt.pageX - pageX;
        const h = Math.max(0, Math.min(360, (touchX / width) * 360));
        updateColor({ h, s: hsv.s, v: hsv.v });
      });
    }
  };

  // RGB Slider PanResponders
  const redSliderPanResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: (evt) => {
      handleRgbSliderMove(evt.nativeEvent, 'r');
    },
    onPanResponderMove: (evt) => {
      handleRgbSliderMove(evt.nativeEvent, 'r');
    },
  });

  const greenSliderPanResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: (evt) => {
      handleRgbSliderMove(evt.nativeEvent, 'g');
    },
    onPanResponderMove: (evt) => {
      handleRgbSliderMove(evt.nativeEvent, 'g');
    },
  });

  const blueSliderPanResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: (evt) => {
      handleRgbSliderMove(evt.nativeEvent, 'b');
    },
    onPanResponderMove: (evt) => {
      handleRgbSliderMove(evt.nativeEvent, 'b');
    },
  });

  const handleRgbSliderMove = (evt: any, channel: 'r' | 'g' | 'b') => {
    const sliderRef = channel === 'r' ? redSliderRef : channel === 'g' ? greenSliderRef : blueSliderRef;
    if (sliderRef.current) {
      sliderRef.current.measure((x, y, width, height, pageX, pageY) => {
        const touchX = evt.pageX - pageX;
        const value = Math.max(0, Math.min(255, Math.round((touchX / width) * 255)));
        const newRgb = { ...rgb, [channel]: value };
        const newHsv = rgbToHsv(newRgb.r, newRgb.g, newRgb.b);
        updateColor(newHsv);
      });
    }
  };

  const handleHexChange = (value: string) => {
    const cleanedValue = value.replace('#', '');
    if (/^[0-9A-Fa-f]{0,6}$/.test(cleanedValue)) {
      const newValue = cleanedValue.length > 0 ? `#${cleanedValue}` : '#';
      setHexValue(newValue);
      if (cleanedValue.length === 6) {
        const rgb = hexToRgb(newValue);
        const newHsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
        setHsv(newHsv);
        onColorChange(newValue);
      }
    }
  };

  const handlePresetColorPress = (presetColor: string) => {
    const rgb = hexToRgb(presetColor);
    const newHsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
    updateColor(newHsv);
  };

  const handleApply = () => {
    if (/^#[0-9A-Fa-f]{6}$/.test(hexValue)) {
      onColorChange(hexValue);
      onClose();
    }
  };

  const rgb = hsvToRgb(hsv.h, hsv.s, hsv.v);
  
  // Create gradient colors for hue slider (convert HSL to RGB)
  const hueGradientColors = [
    rgbToHex(...Object.values(hsvToRgb(0, 100, 100))),    // Red
    rgbToHex(...Object.values(hsvToRgb(60, 100, 100))),   // Yellow
    rgbToHex(...Object.values(hsvToRgb(120, 100, 100))),  // Green
    rgbToHex(...Object.values(hsvToRgb(180, 100, 100))),  // Cyan
    rgbToHex(...Object.values(hsvToRgb(240, 100, 100))),  // Blue
    rgbToHex(...Object.values(hsvToRgb(300, 100, 100))),  // Magenta
    rgbToHex(...Object.values(hsvToRgb(360, 100, 100))),  // Red (wrap around)
  ];

  // Current hue color for palette background (white to current hue)
  const currentHueRgb = hsvToRgb(hsv.h, 100, 100);
  const currentHueColor = rgbToHex(currentHueRgb.r, currentHueRgb.g, currentHueRgb.b);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {/* Header */}
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{title}</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={24} color="#374151" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
            {/* Current Color Preview */}
            <View style={styles.currentColorSection}>
              <Text style={styles.sectionLabel}>Selected Color</Text>
              <View style={styles.currentColorRow}>
                <View
                  style={[
                    styles.largeColorPreview,
                    { backgroundColor: hexValue },
                    (hexValue === '#ffffff' || hexValue === '#FFFFFF') && styles.whiteBorder,
                  ]}
                />
                <View style={styles.colorInfo}>
                  <View style={styles.colorInfoRow}>
                    <Text style={styles.colorInfoLabel}>Hex</Text>
                    <TextInput
                      style={styles.hexInput}
                      value={hexValue}
                      onChangeText={handleHexChange}
                      placeholder="#000000"
                      placeholderTextColor="#9ca3af"
                      autoCapitalize="characters"
                      maxLength={7}
                    />
                  </View>
                  <View style={styles.colorInfoRow}>
                    <Text style={styles.colorInfoLabel}>RGB</Text>
                    <Text style={styles.colorInfoValue}>{rgb.r}, {rgb.g}, {rgb.b}</Text>
                  </View>
                  <View style={styles.colorInfoRow}>
                    <Text style={styles.colorInfoLabel}>HSV</Text>
                    <Text style={styles.colorInfoValue}>{hsv.h}°, {hsv.s}%, {hsv.v}%</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* 2D Color Palette */}
            <View style={styles.paletteSection}>
              <Text style={styles.sectionLabel}>Color Palette</Text>
              <View style={styles.paletteContainer}>
                <View
                  ref={paletteRef}
                  {...palettePanResponder.panHandlers}
                  style={[styles.colorPalette, { width: paletteSize, height: paletteSize }]}
                >
                  {/* Saturation/Value gradient overlay */}
                  <LinearGradient
                    colors={[currentHueColor, '#ffffff']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={StyleSheet.absoluteFill}
                  />
                  <LinearGradient
                    colors={['rgba(0,0,0,0)', 'rgba(0,0,0,1)']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 0, y: 1 }}
                    style={StyleSheet.absoluteFill}
                  />
                  
                  {/* Selection indicator */}
                  <View
                    style={[
                      styles.paletteIndicator,
                      {
                        left: (hsv.s / 100) * paletteSize - 10,
                        top: ((100 - hsv.v) / 100) * paletteSize - 10,
                      },
                    ]}
                  >
                    <View style={styles.paletteIndicatorInner} />
                  </View>
                </View>
              </View>
            </View>

            {/* Hue Slider */}
            <View style={styles.hueSection}>
              <Text style={styles.sectionLabel}>Hue</Text>
              <View
                ref={hueSliderRef}
                {...hueSliderPanResponder.panHandlers}
                style={styles.hueSliderContainer}
              >
                <LinearGradient
                  colors={hueGradientColors}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.hueSlider}
                >
                  {/* Hue indicator */}
                  <View
                    style={[
                      styles.hueIndicator,
                      { left: (hsv.h / 360) * (Dimensions.get('window').width - 64) - 8 },
                    ]}
                  />
                </LinearGradient>
              </View>
            </View>

            {/* RGB Sliders */}
            <View style={styles.slidersSection}>
              <Text style={styles.sectionLabel}>RGB</Text>
              
              {/* Red Slider */}
              <View style={styles.sliderRow}>
                <Text style={styles.sliderLabel}>R</Text>
                <View style={styles.sliderContainer}>
                  <View
                    ref={redSliderRef}
                    {...redSliderPanResponder.panHandlers}
                    style={[styles.sliderTrack, { backgroundColor: '#ffcccc' }]}
                  >
                    <View
                      style={[
                        styles.sliderFill,
                        { width: `${(rgb.r / 255) * 100}%`, backgroundColor: '#ff0000' },
                      ]}
                    />
                    <View
                      style={[
                        styles.sliderThumb,
                        { left: `${(rgb.r / 255) * 100}%` },
                      ]}
                    />
                  </View>
                </View>
                <TextInput
                  style={styles.sliderInput}
                  value={rgb.r.toString()}
                  onChangeText={(text) => {
                    const r = Math.max(0, Math.min(255, parseInt(text) || 0));
                    const newRgb = { ...rgb, r };
                    const newHsv = rgbToHsv(newRgb.r, newRgb.g, newRgb.b);
                    updateColor(newHsv);
                  }}
                  keyboardType="numeric"
                  maxLength={3}
                />
              </View>

              {/* Green Slider */}
              <View style={styles.sliderRow}>
                <Text style={styles.sliderLabel}>G</Text>
                <View style={styles.sliderContainer}>
                  <View
                    ref={greenSliderRef}
                    {...greenSliderPanResponder.panHandlers}
                    style={[styles.sliderTrack, { backgroundColor: '#ccffcc' }]}
                  >
                    <View
                      style={[
                        styles.sliderFill,
                        { width: `${(rgb.g / 255) * 100}%`, backgroundColor: '#00ff00' },
                      ]}
                    />
                    <View
                      style={[
                        styles.sliderThumb,
                        { left: `${(rgb.g / 255) * 100}%` },
                      ]}
                    />
                  </View>
                </View>
                <TextInput
                  style={styles.sliderInput}
                  value={rgb.g.toString()}
                  onChangeText={(text) => {
                    const g = Math.max(0, Math.min(255, parseInt(text) || 0));
                    const newRgb = { ...rgb, g };
                    const newHsv = rgbToHsv(newRgb.r, newRgb.g, newRgb.b);
                    updateColor(newHsv);
                  }}
                  keyboardType="numeric"
                  maxLength={3}
                />
              </View>

              {/* Blue Slider */}
              <View style={styles.sliderRow}>
                <Text style={styles.sliderLabel}>B</Text>
                <View style={styles.sliderContainer}>
                  <View
                    ref={blueSliderRef}
                    {...blueSliderPanResponder.panHandlers}
                    style={[styles.sliderTrack, { backgroundColor: '#ccccff' }]}
                  >
                    <View
                      style={[
                        styles.sliderFill,
                        { width: `${(rgb.b / 255) * 100}%`, backgroundColor: '#0000ff' },
                      ]}
                    />
                    <View
                      style={[
                        styles.sliderThumb,
                        { left: `${(rgb.b / 255) * 100}%` },
                      ]}
                    />
                  </View>
                </View>
                <TextInput
                  style={styles.sliderInput}
                  value={rgb.b.toString()}
                  onChangeText={(text) => {
                    const b = Math.max(0, Math.min(255, parseInt(text) || 0));
                    const newRgb = { ...rgb, b };
                    const newHsv = rgbToHsv(newRgb.r, newRgb.g, newRgb.b);
                    updateColor(newHsv);
                  }}
                  keyboardType="numeric"
                  maxLength={3}
                />
              </View>
            </View>

            {/* Preset Colors */}
            <View style={styles.presetSection}>
              <Text style={styles.sectionLabel}>Preset Colors</Text>
              <View style={styles.presetGrid}>
                {PRESET_COLORS.map((presetColor, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.presetColor,
                      { backgroundColor: presetColor },
                      (presetColor === '#ffffff' || presetColor === '#FFFFFF') && styles.whiteBorder,
                      hexValue?.toUpperCase() === presetColor.toUpperCase() && styles.presetColorSelected,
                    ]}
                    onPress={() => handlePresetColorPress(presetColor)}
                  >
                    {hexValue?.toUpperCase() === presetColor.toUpperCase() && (
                      <Ionicons
                        name="checkmark"
                        size={16}
                        color={presetColor === '#ffffff' || presetColor === '#FFFFFF' ? '#000000' : '#FFFFFF'}
                      />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </ScrollView>

          {/* Footer */}
          <View style={styles.modalFooter}>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.applyButton,
                (!hexValue || !/^#[0-9A-Fa-f]{6}$/.test(hexValue)) && styles.applyButtonDisabled,
              ]}
              onPress={handleApply}
              disabled={!hexValue || !/^#[0-9A-Fa-f]{6}$/.test(hexValue)}
            >
              <Text style={styles.applyButtonText}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
      },
      android: {
        elevation: 10,
      },
    }),
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
  },
  closeButton: {
    padding: 4,
  },
  modalBody: {
    padding: 16,
  },
  currentColorSection: {
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 12,
  },
  currentColorRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
  },
  largeColorPreview: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: '#e1e4e8',
  },
  whiteBorder: {
    borderColor: '#e1e4e8',
    borderWidth: 2,
  },
  colorInfo: {
    flex: 1,
    gap: 8,
  },
  colorInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  colorInfoLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6b7280',
    width: 40,
  },
  colorInfoValue: {
    fontSize: 14,
    color: '#1f2937',
    fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace' }),
  },
  hexInput: {
    flex: 1,
    height: 32,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 6,
    paddingHorizontal: 8,
    fontSize: 14,
    color: '#1f2937',
    backgroundColor: '#ffffff',
    fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace' }),
  },
  paletteSection: {
    marginBottom: 24,
  },
  paletteContainer: {
    alignItems: 'center',
  },
  colorPalette: {
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#e1e4e8',
    position: 'relative',
  },
  paletteIndicator: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ffffff',
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  paletteIndicatorInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#000000',
  },
  hueSection: {
    marginBottom: 24,
  },
  hueSliderContainer: {
    height: 40,
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#e1e4e8',
  },
  hueSlider: {
    height: '100%',
    position: 'relative',
    width: '100%',
  },
  hueIndicator: {
    position: 'absolute',
    top: -2,
    width: 16,
    height: 44,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#ffffff',
    backgroundColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
    marginLeft: -8,
  },
  slidersSection: {
    marginBottom: 24,
    gap: 12,
  },
  sliderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  sliderLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    width: 20,
  },
  sliderContainer: {
    flex: 1,
    height: 32,
    justifyContent: 'center',
  },
  sliderTrack: {
    height: 8,
    borderRadius: 4,
    position: 'relative',
  },
  sliderFill: {
    position: 'absolute',
    left: 0,
    top: 0,
    height: '100%',
    borderRadius: 4,
  },
  sliderThumb: {
    position: 'absolute',
    top: -4,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#0066cc',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
    marginLeft: -8,
  },
  sliderInput: {
    width: 50,
    height: 32,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 6,
    paddingHorizontal: 8,
    fontSize: 14,
    color: '#1f2937',
    textAlign: 'center',
    fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace' }),
  },
  presetSection: {
    marginBottom: 16,
  },
  presetGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  presetColor: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#e1e4e8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  presetColorSelected: {
    borderWidth: 3,
    borderColor: '#0066cc',
  },
  modalFooter: {
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  cancelButton: {
    flex: 1,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#ffffff',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#374151',
  },
  applyButton: {
    flex: 1,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
    backgroundColor: '#0066cc',
  },
  applyButtonDisabled: {
    backgroundColor: '#d1d5db',
  },
  applyButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
});
