import { radius } from '@lel/design';
import type { ReactNode } from 'react';
import { useCallback, useEffect, useMemo, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { clampSwipeOffset, getSwipeTarget } from './swipeRevealMotion';

type OpenSwipe = {
  id: symbol;
  close: () => void;
};

let openSwipe: OpenSwipe | null = null;

export function closeOpenSwipe() {
  if (!openSwipe) return false;

  const current = openSwipe;
  openSwipe = null;
  current.close();
  return true;
}

type SwipeRevealProps = {
  leftAction?: ReactNode;
  leftActionWidth?: number;
  rightAction?: ReactNode;
  rightActionWidth?: number;
  children: ReactNode;
  enabled?: boolean;
};

export default function SwipeReveal({
  leftAction,
  leftActionWidth = 80,
  rightAction,
  rightActionWidth = 80,
  children,
  enabled = true,
}: SwipeRevealProps) {
  const leftWidth = leftAction ? leftActionWidth : 0;
  const rightWidth = rightAction ? rightActionWidth : 0;
  const translateX = useRef(new Animated.Value(0)).current;
  const idRef = useRef(Symbol('swipe-reveal'));
  const startOffsetRef = useRef(0);
  const settledOffsetRef = useRef(0);

  const animateTo = useCallback(
    (value: number) => {
      settledOffsetRef.current = value;

      if (value !== 0) {
        if (openSwipe?.id !== idRef.current) closeOpenSwipe();
        openSwipe = { id: idRef.current, close: () => animateTo(0) };
      } else if (openSwipe?.id === idRef.current) {
        openSwipe = null;
      }

      Animated.spring(translateX, {
        toValue: value,
        friction: 7,
        tension: 40,
        overshootClamping: true,
        useNativeDriver: true,
      }).start();
    },
    [translateX]
  );

  const panGesture = useMemo(
    () =>
      Gesture.Pan()
        .enabled(enabled && (leftWidth > 0 || rightWidth > 0))
        .runOnJS(true)
        .activeOffsetX([-12, 12])
        .failOffsetY([-10, 10])
        .onBegin(() => {
          if (openSwipe?.id !== idRef.current) closeOpenSwipe();
          startOffsetRef.current = settledOffsetRef.current;
        })
        .onUpdate((event) => {
          const nextPosition = clampSwipeOffset(
            startOffsetRef.current + event.translationX / 2,
            leftWidth,
            rightWidth
          );
          translateX.setValue(nextPosition);
        })
        .onEnd((event, success) => {
          if (!success) {
            animateTo(settledOffsetRef.current);
            return;
          }
          const projectedPosition =
            startOffsetRef.current +
            event.translationX / 2 +
            event.velocityX * 0.04;
          animateTo(getSwipeTarget(projectedPosition, leftWidth, rightWidth));
        }),
    [leftWidth, rightWidth, animateTo, enabled, translateX]
  );

  useEffect(() => {
    if (
      !enabled ||
      settledOffsetRef.current > leftWidth ||
      settledOffsetRef.current < -rightWidth
    ) {
      animateTo(0);
    }
  }, [animateTo, enabled, leftWidth, rightWidth]);

  useEffect(() => {
    const id = idRef.current;
    return () => {
      if (openSwipe?.id === id) openSwipe = null;
      translateX.stopAnimation();
    };
  }, [translateX]);

  return (
    <View style={styles.root}>
      {leftWidth > 0 && (
        <View style={[styles.action, styles.leftAction, { width: leftWidth }]}>
          {leftAction}
        </View>
      )}
      {rightWidth > 0 && (
        <View
          style={[styles.action, styles.rightAction, { width: rightWidth }]}
        >
          {rightAction}
        </View>
      )}
      <GestureDetector gesture={panGesture}>
        <Animated.View style={{ transform: [{ translateX }] }}>
          {children}
        </Animated.View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    position: 'relative',
    overflow: 'hidden',
    borderRadius: radius.sm,
  },
  action: {
    position: 'absolute',
    top: 2,
    bottom: 2,
  },
  leftAction: { left: 4 },
  rightAction: { right: 4 },
});
