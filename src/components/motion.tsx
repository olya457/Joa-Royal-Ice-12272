import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  AccessibilityInfo,
  Animated,
  AppState,
  Easing,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
const MotionContext = createContext(false);
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [reduced, setReduced] = useState(true);
  const [active, setActive] = useState(AppState.currentState === 'active');
  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then(value => {
        if (mounted) {
          setReduced(value);
        }
      })
      .catch(() => {});
    const motion = AccessibilityInfo.addEventListener(
      'reduceMotionChanged',
      setReduced,
    );
    const app = AppState.addEventListener('change', value =>
      setActive(value === 'active'),
    );
    return () => {
      mounted = false;
      motion.remove();
      app.remove();
    };
  }, []);
  return (
    <MotionContext.Provider value={!reduced && active}>
      {children}
    </MotionContext.Provider>
  );
}
export const useMotion = () => useContext(MotionContext);
export function Reveal({
  children,
  active = true,
  style,
}: {
  children: React.ReactNode;
  active?: boolean;
  style?: React.ComponentProps<typeof View>['style'];
}) {
  const enabled = useMotion();
  const progress = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (!enabled || !active) {
      progress.setValue(1);
      return;
    }
    progress.setValue(0);
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration: 460,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [active, enabled, progress]);
  return (
    <Animated.View
      style={[
        style,
        {
          opacity: progress,
          transform: [
            {
              translateY: progress.interpolate({
                inputRange: [0, 1],
                outputRange: [14, 0],
              }),
            },
          ],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}
export function WinterAtmosphere({ active = true }: { active?: boolean }) {
  const enabled = useMotion();
  const drift = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!enabled || !active) {
      drift.setValue(0);
      return;
    }
    const animation = Animated.loop(
      Animated.timing(drift, {
        toValue: 1,
        duration: 14000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    animation.start();
    return () => {
      animation.stop();
      drift.setValue(0);
    };
  }, [active, enabled, drift]);
  if (!enabled || !active) {
    return null;
  }
  return (
    <View
      pointerEvents="none"
      accessible={false}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={StyleSheet.absoluteFill}
    >
      {Array.from({ length: 9 }, (_, i) => (
        <Animated.View
          key={i}
          style={{
            position: 'absolute',
            left: `${8 + i * 10}%`,
            top: `${(i * 17) % 85}%`,
            width: i % 3 === 0 ? 4 : 2,
            height: i % 3 === 0 ? 4 : 2,
            backgroundColor: '#d3efff',
            borderRadius: 4,
            opacity: drift.interpolate({
              inputRange: [0, 0.2, 0.8, 1],
              outputRange: [0, 0.28, 0.18, 0],
            }),
            transform: [
              {
                translateY: drift.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-30, 100],
                }),
              },
              {
                translateX: drift.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, i % 2 ? 22 : -22],
                }),
              },
            ],
          }}
        />
      ))}
    </View>
  );
}
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
export function MotionPressable({
  style,
  onPressIn,
  onPressOut,
  ...props
}: React.ComponentProps<typeof Pressable>) {
  const enabled = useMotion();
  const [pressed, setPressed] = useState(false);
  const scale = useRef(new Animated.Value(1)).current;
  const animate = (value: number) => {
    Animated.spring(scale, {
      toValue: value,
      speed: 28,
      bounciness: 3,
      useNativeDriver: true,
    }).start();
  };
  useEffect(() => {
    if (!enabled) {
      scale.stopAnimation();
      scale.setValue(1);
    }
    return () => scale.stopAnimation();
  }, [enabled, scale]);
  return (
    <AnimatedPressable
      {...props}
      onPressIn={event => {
        setPressed(true);
        if (enabled) {
          animate(0.975);
        }
        onPressIn?.(event);
      }}
      onPressOut={event => {
        setPressed(false);
        animate(1);
        onPressOut?.(event);
      }}
      style={[
        typeof style === 'function' ? style({ pressed }) : style,
        { transform: [{ scale }] },
      ]}
    />
  );
}
