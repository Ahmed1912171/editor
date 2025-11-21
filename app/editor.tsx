import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { EditorSidebar } from '@/components/editor/EditorSidebar';
import { EditorContent } from '@/components/editor/EditorContent';
import { EditorPreview } from '@/components/editor/EditorPreview';

type EditorTab = 'settings' | 'pages';

function EditorScreen() {
  const [activeTab, setActiveTab] = useState<EditorTab>('settings');
  const [activePage, setActivePage] = useState<'home' | 'collection' | 'product'>('home');
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState(false);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar style="dark" />
      <View style={styles.layout}>
        <EditorSidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          activePage={activePage}
          onPageChange={setActivePage}
          previewMode={previewMode}
          onPreviewModeChange={setPreviewMode}
        />
        <View style={styles.mainContent}>
          <EditorContent
            activeTab={activeTab}
            activePage={activePage}
            selectedSectionId={selectedSectionId}
            onSectionSelect={setSelectedSectionId}
          />
        </View>
        {previewMode && (
          <View style={styles.previewContainer}>
            <EditorPreview activePage={activePage} />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

export default function Editor() {
  return (
    <ThemeProvider>
      <EditorScreen />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  layout: {
    flex: 1,
    flexDirection: 'row',
  },
  mainContent: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  previewContainer: {
    width: 375,
    backgroundColor: '#ffffff',
    borderLeftWidth: 1,
    borderLeftColor: '#e1e4e8',
    ...Platform.select({
      web: {
        maxHeight: '100vh',
        overflow: 'auto',
      },
    }),
  },
});

