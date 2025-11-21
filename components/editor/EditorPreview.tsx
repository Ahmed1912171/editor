import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { PreviewSection } from './preview/PreviewSection';
import { HeaderPreview } from './preview/HeaderPreview';

interface EditorPreviewProps {
  activePage: 'home' | 'collection' | 'product';
}

export function EditorPreview({ activePage }: EditorPreviewProps) {
  const { theme } = useTheme();
  const sections = theme.pages[activePage];
  const sortedSections = [...sections].sort((a, b) => a.order - b.order);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={true}
      scrollEnabled={true}
      nestedScrollEnabled={true}
      keyboardShouldPersistTaps="handled"
    >
      <View
        style={[
          styles.preview,
          {
            backgroundColor: theme.settings.colors.background,
          },
        ]}
      >
        {/* Announcement Bar - Always shown above Header if enabled */}
        {theme.settings.announcementBar.enabled && (
          <View
            style={[
              styles.announcementBar,
              {
                backgroundColor: theme.settings.announcementBar.backgroundColor,
              },
            ]}
          >
            <Text
              style={[
                styles.announcementText,
                {
                  color: theme.settings.announcementBar.textColor,
                },
              ]}
              numberOfLines={1}
            >
              {theme.settings.announcementBar.message}
            </Text>
            {theme.settings.announcementBar.linkText && (
              <TouchableOpacity style={styles.announcementLink}>
                <Text
                  style={[
                    styles.announcementLinkText,
                    {
                      color: theme.settings.announcementBar.textColor,
                    },
                  ]}
                >
                  {theme.settings.announcementBar.linkText}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {/* Header - Always shown */}
        <HeaderPreview theme={theme} />

        {sortedSections.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyBox} />
            <View style={styles.emptyText}>
              <View style={styles.emptyLine} />
              <View style={[styles.emptyLine, styles.emptyLineShort]} />
            </View>
          </View>
        ) : (
          sortedSections.map((section) => (
            <PreviewSection key={section.id} section={section} theme={theme} />
          ))
        )}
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
    padding: 16,
    alignItems: 'center',
    paddingTop: 60,
  },
  preview: {
    width: '100%',
    minHeight: '100%',
    borderRadius: 8,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  announcementBar: {
    width: '100%',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  announcementText: {
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
    textAlign: 'center',
  },
  announcementLink: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  announcementLinkText: {
    fontSize: 14,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  emptyState: {
    padding: 48,
    alignItems: 'center',
    gap: 16,
  },
  emptyBox: {
    width: 200,
    height: 120,
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
  },
  emptyText: {
    gap: 8,
    alignItems: 'center',
  },
  emptyLine: {
    width: 180,
    height: 12,
    backgroundColor: '#e5e7eb',
    borderRadius: 6,
  },
  emptyLineShort: {
    width: 120,
  },
});

