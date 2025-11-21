import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { PageSection } from '@/types/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface AddSectionModalProps {
  visible: boolean;
  onClose: () => void;
  onAddSection: (sectionType: PageSection['type']) => void;
}

const SECTION_TYPES: { type: PageSection['type']; name: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { type: 'hero', name: 'Hero', icon: 'home-outline' },
  { type: 'image_banner', name: 'Image Banner', icon: 'image-outline' },
  { type: 'rich_text', name: 'Rich Text', icon: 'document-text-outline' },
  { type: 'featured_collection', name: 'Featured Collection', icon: 'grid-outline' },
  { type: 'product_grid', name: 'Product Grid', icon: 'cube-outline' },
  { type: 'carousel', name: 'Carousel', icon: 'albums-outline' },
  { type: 'newsletter', name: 'Newsletter', icon: 'mail-outline' },
  { type: 'image_with_text', name: 'Image with Text', icon: 'images-outline' },
  { type: 'collage', name: 'Collage', icon: 'layers-outline' },
  { type: 'countdown_timer', name: 'Countdown Timer', icon: 'timer-outline' },
];

export function AddSectionModal({ visible, onClose, onAddSection }: AddSectionModalProps) {
  if (!visible) return null;

  const handleSelectSection = (sectionType: PageSection['type']) => {
    onAddSection(sectionType);
    onClose();
  };

  const modalWidth = Math.min(320, SCREEN_WIDTH - 40);

  return (
    <>
      {/* Overlay backdrop - captures all clicks outside modal */}
      <TouchableOpacity 
        style={styles.overlay} 
        activeOpacity={1}
        onPress={onClose}
      />
      
      {/* Compact modal content - centered, prevents clicks from reaching overlay */}
      <View 
        style={[styles.modalContent, { width: modalWidth, marginLeft: -(modalWidth / 2) }]}
        pointerEvents="box-none"
      >
        <View style={styles.modalInner} pointerEvents="auto">
          <View style={styles.header}>
            <Text style={styles.title}>Add Section</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={20} color="#6b7280" />
            </TouchableOpacity>
          </View>

          {/* Grid layout for all sections */}
          <View style={styles.gridContainer}>
            {SECTION_TYPES.map((section) => (
              <TouchableOpacity
                key={section.type}
                style={styles.gridItem}
                onPress={() => handleSelectSection(section.type)}
              >
                <Ionicons name={section.icon} size={20} color="#0066cc" />
                <Text style={styles.gridItemText} numberOfLines={1}>
                  {section.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    zIndex: 999,
  },
  modalContent: {
    position: 'absolute',
    top: '40%',
    left: '50%',
    marginTop: -200,
    maxHeight: 400,
    zIndex: 1000,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalInner: {
    width: '100%',
    maxHeight: 400,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e1e4e8',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  closeButton: {
    padding: 4,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 12,
    gap: 8,
  },
  gridItem: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#f9fafb',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e1e4e8',
    gap: 8,
  },
  gridItemText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '500',
    color: '#374151',
  },
});

