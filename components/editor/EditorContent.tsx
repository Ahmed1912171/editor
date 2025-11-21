import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { SettingsEditor } from './SettingsEditor';
import { PagesEditor } from './PagesEditor';

type EditorTab = 'settings' | 'pages';

interface EditorContentProps {
  activeTab: EditorTab;
  activePage: 'home' | 'collection' | 'product';
  selectedSectionId: string | null;
  onSectionSelect: (sectionId: string | null) => void;
}

export function EditorContent({
  activeTab,
  activePage,
  selectedSectionId,
  onSectionSelect,
}: EditorContentProps) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {activeTab === 'settings' && <SettingsEditor />}
      {activeTab === 'pages' && (
        <PagesEditor activePage={activePage} selectedSectionId={selectedSectionId} onSectionSelect={onSectionSelect} />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  contentContainer: {
    padding: 24,
  },
});

