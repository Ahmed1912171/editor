import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type EditorTab = 'settings' | 'pages';

interface EditorSidebarProps {
  activeTab: EditorTab;
  onTabChange: (tab: EditorTab) => void;
  activePage: 'home' | 'collection' | 'product';
  onPageChange: (page: 'home' | 'collection' | 'product') => void;
  previewMode: boolean;
  onPreviewModeChange: (enabled: boolean) => void;
}

export function EditorSidebar({
  activeTab,
  onTabChange,
  activePage,
  onPageChange,
  previewMode,
  onPreviewModeChange,
}: EditorSidebarProps) {
  return (
    <View style={styles.sidebar}>
      <View style={styles.header}>
        <Text style={styles.logo}>Theme Editor</Text>
      </View>
      
      <ScrollView style={styles.scrollContent}>
        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'settings' && styles.tabActive]}
            onPress={() => onTabChange('settings')}
          >
            <Ionicons
              name="settings-outline"
              size={20}
              color={activeTab === 'settings' ? '#0066cc' : '#6b7280'}
            />
            <Text style={[styles.tabText, activeTab === 'settings' && styles.tabTextActive]}>
              Settings
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === 'pages' && styles.tabActive]}
            onPress={() => onTabChange('pages')}
          >
            <Ionicons
              name="document-text-outline"
              size={20}
              color={activeTab === 'pages' ? '#0066cc' : '#6b7280'}
            />
            <Text style={[styles.tabText, activeTab === 'pages' && styles.tabTextActive]}>
              Pages
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'pages' && (
          <View style={styles.pageTabs}>
            <Text style={styles.pageSectionTitle}>Page Templates</Text>
            <TouchableOpacity
              style={[styles.pageTab, activePage === 'home' && styles.pageTabActive]}
              onPress={() => onPageChange('home')}
            >
              <Text style={[styles.pageTabText, activePage === 'home' && styles.pageTabTextActive]}>
                Home
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.pageTab, activePage === 'collection' && styles.pageTabActive]}
              onPress={() => onPageChange('collection')}
            >
              <Text
                style={[styles.pageTabText, activePage === 'collection' && styles.pageTabTextActive]}
              >
                Collection
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.pageTab, activePage === 'product' && styles.pageTabActive]}
              onPress={() => onPageChange('product')}
            >
              <Text style={[styles.pageTabText, activePage === 'product' && styles.pageTabTextActive]}>
                Product
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.previewButton, previewMode && styles.previewButtonActive]}
          onPress={() => onPreviewModeChange(!previewMode)}
        >
          <Ionicons
            name={previewMode ? 'eye' : 'eye-outline'}
            size={20}
            color={previewMode ? '#ffffff' : '#0066cc'}
          />
          <Text
            style={[styles.previewButtonText, previewMode && styles.previewButtonTextActive]}
          >
            Preview
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    width: 240,
    backgroundColor: '#ffffff',
    borderRightWidth: 1,
    borderRightColor: '#e1e4e8',
    flex: 1,
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e1e4e8',
    height: 64,
    justifyContent: 'center',
  },
  logo: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
  },
  scrollContent: {
    flex: 1,
  },
  tabs: {
    paddingVertical: 8,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  tabActive: {
    backgroundColor: '#f0f7ff',
    borderRightWidth: 3,
    borderRightColor: '#0066cc',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6b7280',
  },
  tabTextActive: {
    color: '#0066cc',
    fontWeight: '600',
  },
  pageTabs: {
    paddingVertical: 8,
    paddingHorizontal: 8,
  },
  pageSectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#9ca3af',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    paddingHorizontal: 8,
    paddingVertical: 8,
    marginBottom: 4,
  },
  pageTab: {
    paddingHorizontal: 8,
    paddingVertical: 10,
    borderRadius: 6,
    marginBottom: 2,
  },
  pageTabActive: {
    backgroundColor: '#f0f7ff',
  },
  pageTabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6b7280',
  },
  pageTabTextActive: {
    color: '#0066cc',
    fontWeight: '600',
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e1e4e8',
  },
  previewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#0066cc',
    backgroundColor: '#ffffff',
    gap: 8,
  },
  previewButtonActive: {
    backgroundColor: '#0066cc',
    borderColor: '#0066cc',
  },
  previewButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0066cc',
  },
  previewButtonTextActive: {
    color: '#ffffff',
  },
});

