import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import type { PageSection, Theme } from '@/types/theme';

interface PreviewSectionProps {
  section: PageSection;
  theme: Theme;
}

export function PreviewSection({ section, theme }: PreviewSectionProps) {
  const renderSection = () => {
    switch (section.type) {
      case 'announcement_bar':
        return (
          <View
            style={[
              styles.announcementBar,
              {
                backgroundColor: section.settings.backgroundColor || '#000000',
              },
            ]}
          >
            <Text
              style={[
                styles.announcementText,
                {
                  color: section.settings.textColor || '#ffffff',
                },
              ]}
              numberOfLines={1}
            >
              {section.settings.message || 'Free shipping on orders over $50'}
            </Text>
            {section.settings.linkText && (
              <TouchableOpacity style={styles.announcementLink}>
                <Text
                  style={[
                    styles.announcementLinkText,
                    {
                      color: section.settings.textColor || '#ffffff',
                    },
                  ]}
                >
                  {section.settings.linkText}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        );

      case 'hero':
        return (
          <View style={styles.heroContainer}>
            <Text
              style={[
                styles.heroTitle,
                {
                  color: theme.settings.colors.text,
                  fontFamily: theme.settings.typography.headingFont,
                },
              ]}
            >
              {section.settings.title || 'Welcome to Our Store'}
            </Text>
            {section.settings.subtitle && (
              <Text
                style={[
                  styles.heroSubtitle,
                  {
                    color: theme.settings.colors.secondary,
                    fontFamily: theme.settings.typography.baseFont,
                  },
                ]}
              >
                {section.settings.subtitle}
              </Text>
            )}
            {section.settings.ctaText && (
              <TouchableOpacity
                style={[
                  styles.heroButton,
                  {
                    backgroundColor: theme.settings.colors.accent,
                    borderRadius: parseInt(theme.settings.borderRadius) || 4,
                  },
                ]}
              >
                <Text style={styles.heroButtonText}>{section.settings.ctaText}</Text>
              </TouchableOpacity>
            )}
          </View>
        );

      case 'rich_text':
        return (
          <View style={styles.richTextContainer}>
            <Text
              style={[
                styles.richText,
                {
                  color: theme.settings.colors.text,
                  fontFamily: theme.settings.typography.baseFont,
                },
              ]}
            >
              {section.settings.content || 'Rich text content goes here...'}
            </Text>
          </View>
        );

      case 'image_banner':
        return (
          <View style={styles.imageBannerContainer}>
            {section.settings.image ? (
              <Image
                source={{ uri: section.settings.image }}
                style={styles.bannerImage}
                resizeMode="cover"
              />
            ) : (
              <View style={styles.bannerPlaceholder}>
                <Text style={styles.placeholderText}>Image Banner</Text>
              </View>
            )}
          </View>
        );

      default:
        return (
          <View style={styles.defaultSection}>
            <Text style={styles.defaultText}>{section.name}</Text>
            <Text style={styles.defaultSubtext}>{section.type}</Text>
          </View>
        );
    }
  };

  return (
    <View
      style={[
        styles.section,
        {
          marginBottom: parseInt(theme.settings.spacing) * 2 || 16,
        },
      ]}
    >
      {renderSection()}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: '100%',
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
  heroContainer: {
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 200,
    gap: 16,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: '700',
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.8,
  },
  heroButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    marginTop: 8,
  },
  heroButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  richTextContainer: {
    padding: 24,
  },
  richText: {
    fontSize: 16,
    lineHeight: 24,
  },
  imageBannerContainer: {
    width: '100%',
    height: 200,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  bannerPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#9ca3af',
    fontSize: 14,
  },
  defaultSection: {
    padding: 24,
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderStyle: 'dashed',
  },
  defaultText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#6b7280',
    marginBottom: 4,
  },
  defaultSubtext: {
    fontSize: 12,
    color: '#9ca3af',
    textTransform: 'capitalize',
  },
});

