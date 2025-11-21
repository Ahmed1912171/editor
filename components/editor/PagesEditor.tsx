import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { PageSectionsList } from './pages/PageSectionsList';
import { SectionEditor } from './pages/SectionEditor';

interface PagesEditorProps {
  activePage: 'home' | 'collection' | 'product';
  selectedSectionId: string | null;
  onSectionSelect: (sectionId: string | null) => void;
}

export function PagesEditor({ activePage, selectedSectionId, onSectionSelect }: PagesEditorProps) {
  const { theme } = useTheme();
  const sections = theme.pages[activePage];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.title}>{activePage.charAt(0).toUpperCase() + activePage.slice(1)} Page</Text>
        <Text style={styles.subtitle}>Manage sections and blocks</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.sectionsList}>
          <PageSectionsList
            activePage={activePage}
            sections={sections}
            selectedSectionId={selectedSectionId}
            onSectionSelect={onSectionSelect}
          />
        </View>

        {selectedSectionId && (
          <View style={styles.sectionEditor}>
            <SectionEditor
              activePage={activePage}
              sectionId={selectedSectionId}
              onClose={() => onSectionSelect(null)}
            />
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 32,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
  },
  content: {
    gap: 24,
  },
  sectionsList: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e1e4e8',
  },
  sectionEditor: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e1e4e8',
  },
});

