import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ColorsEditor } from './settings/ColorsEditor';
import { TypographyEditor } from './settings/TypographyEditor';
import { SpacingEditor } from './settings/SpacingEditor';
import { BorderRadiusEditor } from './settings/BorderRadiusEditor';

export function SettingsEditor() {
  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <ColorsEditor />
      </View>

      <View style={styles.section}>
        <TypographyEditor />
      </View>

      <View style={styles.section}>
        <SpacingEditor />
      </View>

      <View style={styles.section}>
        <BorderRadiusEditor />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 20,
  },
  section: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e1e4e8',
  },
});

