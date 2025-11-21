import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PageSectionsList } from './pages/PageSectionsList';
import { AnnouncementBarEditor } from './settings/AnnouncementBarEditor';
import { HeaderEditor } from './settings/HeaderEditor';
import { useTheme } from '@/contexts/ThemeContext';

interface UnifiedEditorProps {
  activePage: 'home' | 'collection' | 'product';
  onPageChange: (page: 'home' | 'collection' | 'product') => void;
}

export function UnifiedEditor({ activePage, onPageChange }: UnifiedEditorProps) {
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null);
  const { theme } = useTheme();
  const sections = theme.pages[activePage];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      showsVerticalScrollIndicator={true}
      nestedScrollEnabled={true}
      scrollEnabled={true}
      bounces={true}
    >
      {/* Content */}
      <View style={styles.pagesContent}>
        {/* Announcement Bar Editor - Always fixed above sections */}
        <View style={styles.sectionCard}>
          <AnnouncementBarEditor />
        </View>

        {/* Header Editor - Always fixed above sections */}
        <View style={styles.sectionCard}>
          <HeaderEditor />
        </View>

        <View style={styles.sectionCard}>
          <PageSectionsList
            activePage={activePage}
            sections={sections}
            selectedSectionId={selectedSectionId}
            onSectionSelect={setSelectedSectionId}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  contentContainer: {
    paddingBottom: Platform.select({ ios: 400, android: 200 }),
    flexGrow: 1,
  },
  pagesContent: {
    padding: 20,
    gap: 20,
  },
  sectionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e1e4e8',
  },
});

