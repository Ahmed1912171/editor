import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/contexts/ThemeContext';
import { AddSectionModal } from './AddSectionModal';
import { SectionEditor } from './SectionEditor';
import type { PageSection } from '@/types/theme';

interface PageSectionsListProps {
  activePage: 'home' | 'collection' | 'product';
  sections: PageSection[];
  selectedSectionId: string | null;
  onSectionSelect: (sectionId: string | null) => void;
}

export function PageSectionsList({
  activePage,
  sections,
  selectedSectionId,
  onSectionSelect,
}: PageSectionsListProps) {
  const { deletePageSection, addPageSection, updatePageSection } = useTheme();
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [insertAfterIndex, setInsertAfterIndex] = useState<number | undefined>(undefined);

  const sortedSections = [...sections].sort((a, b) => a.order - b.order);

  const handleDeleteSection = (sectionId: string) => {
    deletePageSection(activePage, sectionId);
    if (selectedSectionId === sectionId) {
      onSectionSelect(null);
    }
  };

  const openAddModal = (afterIndex?: number) => {
    setInsertAfterIndex(afterIndex);
    setAddModalVisible(true);
  };

  const handleAddSection = (sectionType: PageSection['type']) => {
    const newOrder = insertAfterIndex !== undefined 
      ? sortedSections[insertAfterIndex].order + 1 
      : sections.length > 0 
        ? Math.max(...sections.map(s => s.order)) + 1 
        : 0;
    
    const newSection: PageSection = {
      id: `section-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type: sectionType,
      name: `${sectionType.charAt(0).toUpperCase() + sectionType.slice(1).replace('_', ' ')} Section`,
      settings: getDefaultSettings(sectionType),
      order: newOrder,
    };
    
    // Update order of existing sections if inserting in the middle
    if (insertAfterIndex !== undefined) {
      sortedSections.forEach((section, index) => {
        if (index > insertAfterIndex && section.order >= newOrder) {
          updatePageSection(activePage, section.id, { order: section.order + 1 });
        }
      });
    }
    
    addPageSection(activePage, newSection);
    setAddModalVisible(false);
    setInsertAfterIndex(undefined);
    onSectionSelect(newSection.id);
  };

  const getDefaultSettings = (type: PageSection['type']): Record<string, any> => {
    switch (type) {
      case 'announcement_bar':
        return {
          message: 'Free shipping on orders over $50',
          link: '/collections/all',
          linkText: 'Shop Now',
          backgroundColor: '#000000',
          textColor: '#ffffff',
          showCloseButton: true,
        };
      case 'hero':
        return {
          title: 'Welcome to Our Store',
          subtitle: 'Discover amazing products',
          image: '',
          ctaText: 'Shop Now',
          ctaLink: '/collections/all',
        };
      case 'image_banner':
        return {
          image: '',
          link: '/collections/all',
        };
      case 'rich_text':
        return {
          content: 'Add your content here...',
        };
      case 'featured_collection':
        return {
          collectionId: '',
          title: 'Featured Collection',
        };
      case 'product_grid':
        return {
          title: 'Products',
          collectionId: '',
          limit: 8,
        };
      case 'carousel':
        return {
          title: 'Featured Products',
          collectionId: '',
        };
      case 'newsletter':
        return {
          title: 'Subscribe to our newsletter',
          subtitle: 'Get updates on new products',
        };
      case 'image_with_text':
        return {
          image: '',
          title: 'Section Title',
          text: 'Add your text here...',
          layout: 'left',
        };
      case 'collage':
        return {
          images: [],
        };
      case 'countdown_timer':
        return {
          title: 'Sale Ends In',
          endDate: '',
        };
      default:
        return {};
    }
  };

  const getSectionIcon = (type: PageSection['type']) => {
    const iconMap: Record<PageSection['type'], keyof typeof Ionicons.glyphMap> = {
      announcement_bar: 'megaphone-outline',
      hero: 'home-outline',
      image_banner: 'image-outline',
      rich_text: 'document-text-outline',
      featured_collection: 'grid-outline',
      product_grid: 'cube-outline',
      carousel: 'albums-outline',
      newsletter: 'mail-outline',
      image_with_text: 'images-outline',
      collage: 'layers-outline',
      countdown_timer: 'timer-outline',
    };
    return iconMap[type] || 'square-outline';
  };

  return (
    <View style={styles.container}>
      {sortedSections.length === 0 ? (
        <View style={styles.emptyState}>
          <TouchableOpacity
            style={styles.emptyAddButton}
            onPress={() => openAddModal()}
          >
            <Ionicons name="add-circle-outline" size={48} color="#0066cc" />
            <Text style={styles.emptyText}>Add your first section</Text>
            <Text style={styles.emptySubtext}>Tap to add a section</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.sectionsContainer}>
          {sortedSections.map((section, index) => (
            <React.Fragment key={section.id}>
              <View
                style={[
                  styles.sectionItem,
                  selectedSectionId === section.id && styles.sectionItemSelected,
                ]}
              >
                <TouchableOpacity
                  style={styles.sectionContent}
                  onPress={() => onSectionSelect(selectedSectionId === section.id ? null : section.id)}
                >
                  <Ionicons
                    name={getSectionIcon(section.type)}
                    size={20}
                    color={selectedSectionId === section.id ? '#0066cc' : '#6b7280'}
                  />
                  <View style={styles.sectionInfo}>
                    <Text
                      style={[
                        styles.sectionName,
                        selectedSectionId === section.id && styles.sectionNameSelected,
                      ]}
                    >
                      {section.name}
                    </Text>
                    <Text style={styles.sectionType}>{section.type.replace('_', ' ')}</Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleDeleteSection(section.id)}
                >
                  <Ionicons name="trash-outline" size={18} color="#ef4444" />
                </TouchableOpacity>
              </View>
              
              {/* Section Editor - Shows directly below selected section */}
              {selectedSectionId === section.id && (
                <View style={styles.sectionEditorContainer}>
                  <SectionEditor
                    activePage={activePage}
                    sectionId={section.id}
                    onClose={() => onSectionSelect(null)}
                  />
                </View>
              )}
              
              {/* Add Section Button Below */}
              <TouchableOpacity
                style={styles.addSectionButton}
                onPress={() => openAddModal(index)}
              >
                <View style={styles.addSectionLine} />
                <View style={styles.addSectionIconContainer}>
                  <Ionicons name="add-circle" size={24} color="#0066cc" />
                </View>
              </TouchableOpacity>
            </React.Fragment>
          ))}
        </View>
      )}

      {/* Add Section Modal */}
      <AddSectionModal
        visible={addModalVisible}
        onClose={() => {
          setAddModalVisible(false);
          setInsertAfterIndex(undefined);
        }}
        onAddSection={handleAddSection}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
    gap: 8,
  },
  emptyAddButton: {
    alignItems: 'center',
    gap: 8,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#6b7280',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#9ca3af',
  },
  sectionsContainer: {
    gap: 8,
  },
  sectionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e1e4e8',
    borderRadius: 6,
    backgroundColor: '#ffffff',
    overflow: 'hidden',
  },
  sectionItemSelected: {
    borderColor: '#0066cc',
    borderWidth: 2,
    backgroundColor: '#f0f7ff',
  },
  sectionContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 12,
  },
  sectionInfo: {
    flex: 1,
    gap: 2,
  },
  sectionName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  sectionNameSelected: {
    color: '#0066cc',
    fontWeight: '600',
  },
  sectionType: {
    fontSize: 12,
    color: '#9ca3af',
    textTransform: 'capitalize',
  },
  deleteButton: {
    padding: 12,
  },
  addSectionButton: {
    position: 'relative',
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 4,
  },
  addSectionLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: '#e1e4e8',
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  addSectionIconContainer: {
    paddingHorizontal: 4,
    paddingVertical: 4,
  },
  sectionEditorContainer: {
    marginTop: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e1e4e8',
    borderRadius: 6,
    backgroundColor: '#ffffff',
    overflow: 'hidden',
  },
});

