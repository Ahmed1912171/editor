import React, { useCallback, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  Platform,
  KeyboardAvoidingView,
  Keyboard,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const SPRING_CONFIG = {
  damping: 80,
  stiffness: 300,
};

interface BottomSheetProps {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  snapPoints?: number[]; // Array of heights (0-1 as percentages)
  initialSnapPoint?: number; // Index of initial snap point
  enablePanDownToClose?: boolean;
  backdropOpacity?: number;
}

export function BottomSheet({
  visible,
  onClose,
  children,
  snapPoints = [0.9, 0.5, 0.3], // 90%, 50%, 30% of screen height
  initialSnapPoint = 0, // Start at 90%
  enablePanDownToClose = true,
  backdropOpacity = 0.5,
}: BottomSheetProps) {
  const insets = useSafeAreaInsets();
  const translateY = useSharedValue(SCREEN_HEIGHT);
  const context = useSharedValue({ y: 0 });
  const currentSnapPoint = useSharedValue(initialSnapPoint);

  useEffect(() => {
    if (visible) {
      const targetHeight = SCREEN_HEIGHT * (1 - snapPoints[initialSnapPoint]);
      translateY.value = withSpring(targetHeight, SPRING_CONFIG);
      currentSnapPoint.value = initialSnapPoint;
    } else {
      translateY.value = withSpring(SCREEN_HEIGHT, SPRING_CONFIG);
    }
  }, [visible, initialSnapPoint, snapPoints]);

  const maxSnapPoint = Math.max(...snapPoints);
  const sheetHeight = SCREEN_HEIGHT * maxSnapPoint;

  const animatedSheetStyle = useAnimatedStyle(() => {
    const currentHeight = SCREEN_HEIGHT - translateY.value;
    return {
      transform: [{ translateY: translateY.value }],
      height: Math.min(currentHeight, sheetHeight),
    };
  });

  const animatedBackdropStyle = useAnimatedStyle(() => {
    return {
      opacity: visible
        ? withTiming(backdropOpacity, { duration: 300 })
        : withTiming(0, { duration: 300 }),
    };
  });

  const gesture = Gesture.Pan()
    .activeOffsetY([-10, 10]) // Only activate if moved vertically by at least 10px
    .shouldCancelWhenOutside(false) // Don't cancel when touch moves outside
    .onStart(() => {
      context.value = { y: translateY.value };
    })
    .onUpdate((event) => {
      const newTranslateY = context.value.y + event.translationY;
      const minTranslateY = SCREEN_HEIGHT * (1 - Math.max(...snapPoints)); // 90% max
      const maxTranslateY = SCREEN_HEIGHT * (1 - Math.min(...snapPoints)); // 20% min
      // Allow dragging within bounds (between min and max snap points)
      if (newTranslateY >= minTranslateY && newTranslateY <= maxTranslateY) {
        translateY.value = newTranslateY;
      }
    })
    .onEnd((event) => {
      // Always snap to nearest snap point - never close
      const currentHeight = SCREEN_HEIGHT - translateY.value;
      let closestSnapIndex = 0;
      let closestDistance = Infinity;

      snapPoints.forEach((snapPoint, index) => {
        const snapHeight = SCREEN_HEIGHT * snapPoint;
        const distance = Math.abs(currentHeight - snapHeight);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestSnapIndex = index;
        }
      });

      currentSnapPoint.value = closestSnapIndex;
      const targetHeight = SCREEN_HEIGHT * (1 - snapPoints[closestSnapIndex]);
      translateY.value = withSpring(targetHeight, SPRING_CONFIG);
    });

  const handleBackdropPress = useCallback(() => {
    // Disable backdrop press to close - always keep editor visible
    // Just snap to lowest snap point instead
    const minSnapPoint = Math.min(...snapPoints);
    const minSnapIndex = snapPoints.indexOf(minSnapPoint);
    const targetHeight = SCREEN_HEIGHT * (1 - minSnapPoint);
    translateY.value = withSpring(targetHeight, SPRING_CONFIG);
    currentSnapPoint.value = minSnapIndex;
  }, [snapPoints]);

  if (!visible) return null;

  return (
    <>
      {/* Backdrop - transparent, doesn't block touches */}
      <Animated.View style={[styles.backdrop, animatedBackdropStyle]} pointerEvents="none" />

      {/* Bottom Sheet - positioned absolutely, only captures touches in content area */}
      <View style={styles.wrapper} pointerEvents="box-none" collapsable={false}>
        <GestureHandlerRootView style={styles.gestureRoot} pointerEvents="box-none">
          <GestureDetector gesture={gesture}>
            <Animated.View
              style={[
                styles.sheet,
                animatedSheetStyle,
                { paddingBottom: Math.max(insets.bottom, 16) },
              ]}
              pointerEvents="box-none"
              collapsable={false}
            >
              {/* Drag Handle - captures touches for dragging */}
              <View style={styles.dragHandleContainer} pointerEvents="auto">
                <View style={styles.dragHandle}>
                  <View style={styles.dragHandleBar} />
                </View>
              </View>

              {/* Content with Keyboard Avoiding - only this captures touches */}
              <KeyboardAvoidingView
                style={styles.keyboardAvoidingView}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
                enabled={true}
                pointerEvents="box-none"
              >
                <View style={styles.content} pointerEvents="auto">{children}</View>
              </KeyboardAvoidingView>
            </Animated.View>
          </GestureDetector>
        </GestureHandlerRootView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1000,
  },
  gestureRoot: {
    ...StyleSheet.absoluteFillObject,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000000',
  },
  sheet: {
    position: 'absolute',
    width: '100%',
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: SCREEN_HEIGHT,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
      },
      android: {
        elevation: 10,
      },
    }),
  },
  dragHandleContainer: {
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 12,
    justifyContent: 'center',
    width: '100%',
    backgroundColor: '#f3f4f6',
  },
  dragHandle: {
    width: 60,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dragHandleBar: {
    width: 48,
    height: 5,
    backgroundColor: '#9ca3af',
    borderRadius: 3,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  content: {
    flex: 1,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
});

