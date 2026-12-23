import React, { useEffect, useMemo, useRef } from "react";
import { Animated, Easing, Platform, View, useWindowDimensions } from "react-native";

const COLORS = ["#FDE047", "#F472B6", "#38BDF8", "#22C55E", "#F97316", "#A78BFA", "#F8FAFC"];

/** A burst of confetti falling over the screen once (winner screens). Ignores touches. */
export function Confetti({ pieces = 60 }: { pieces?: number }) {
  const { width, height } = useWindowDimensions();
  const progress = useRef(new Animated.Value(0)).current;
  const items = useMemo(
    () =>
      Array.from({ length: pieces }, (_, index) => ({
        key: index,
        left: Math.random(),
        delay: Math.random() * 0.35,
        drift: (Math.random() - 0.5) * 160,
        size: 7 + Math.random() * 7,
        spin: 2 + Math.random() * 5,
        color: COLORS[index % COLORS.length],
      })),
    [pieces]
  );

  useEffect(() => {
    progress.setValue(0);
    Animated.timing(progress, { toValue: 1, duration: 4200, easing: Easing.linear, useNativeDriver: true }).start();
  }, [progress]);

  return (
    // Fixed to the window on the web, so it covers the whole screen wherever it is rendered.
    <View
      pointerEvents="none"
      style={[
        { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, overflow: "hidden", zIndex: 10 },
        Platform.OS === "web" ? ({ position: "fixed" } as object) : null,
      ]}
    >
      {items.map((item) => {
        const start = item.delay;
        const end = Math.min(1, start + 0.65);
        return (
          <Animated.View
            key={item.key}
            style={{
              position: "absolute",
              top: -20,
              left: item.left * width,
              width: item.size,
              height: item.size * 1.6,
              borderRadius: 2,
              backgroundColor: item.color,
              opacity: progress.interpolate({ inputRange: [0, start, end - 0.08, end, 1], outputRange: [0, 1, 1, 0, 0] }),
              transform: [
                { translateY: progress.interpolate({ inputRange: [0, start, end, 1], outputRange: [0, 0, height + 40, height + 40] }) },
                { translateX: progress.interpolate({ inputRange: [0, start, end, 1], outputRange: [0, 0, item.drift, item.drift] }) },
                { rotate: progress.interpolate({ inputRange: [0, 1], outputRange: ["0deg", `${item.spin * 360}deg`] }) },
              ],
            }}
          />
        );
      })}
    </View>
  );
}
