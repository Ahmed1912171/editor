import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { UnifiedEditor } from '@/components/editor/UnifiedEditor';
import { EditorPreview } from '@/components/editor/EditorPreview';
import { Ionicons } from '@expo/vector-icons';

function EditorScreen() {
  const [activePage, setActivePage] = useState<'home' | 'collection' | 'product'>('home');
  const [bottomSheetVisible, setBottomSheetVisible] = useState(true); // Always visible

  const editorContent = <UnifiedEditor activePage={activePage} onPageChange={setActivePage} />;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar style="dark" />
      
      {/* Main Background Content - Preview always visible and scrollable */}
      <View style={styles.backgroundContent}>
        <EditorPreview activePage={activePage} />
      </View>

      {/* Bottom Sheet with Editor - Always Visible, positioned absolutely */}
      <View style={styles.bottomSheetContainer} pointerEvents="box-none">
        <BottomSheet
          visible={bottomSheetVisible}
          onClose={() => {}} // Prevent closing
          snapPoints={[0.9, 0.45, 0.2]}
          initialSnapPoint={1}
          enablePanDownToClose={false}
          backdropOpacity={0} // No backdrop - keep preview fully visible
        >
          {editorContent}
        </BottomSheet>
      </View>
    </SafeAreaView>
  );
}

export default function Index() {
  return (
    <ThemeProvider>
      <EditorScreen />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  backgroundContent: {
    flex: 1,
    width: '100%',
    zIndex: 1,
  },
  bottomSheetContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1000,
    pointerEvents: 'box-none',
  },
  overlay: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  openButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0066cc',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
    marginTop: 16,
  },
  openButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

