import React, { useEffect, useRef } from "react";
import { View, Animated, Image, StatusBar } from "react-native";
import { styles } from "./SplashScreen.styles";

export const SplashScreen = () => {
  const progressAnim = useRef(new Animated.Value(0)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const subtitleOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(titleOpacity, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(subtitleOpacity, {
        toValue: 1,
        duration: 800,
        delay: 300,
        useNativeDriver: true,
      }),
    ]).start();

    // Progress bar animation (2 seconds)
    Animated.loop(
      Animated.sequence([
        Animated.timing(progressAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: false,
        }),
        Animated.timing(progressAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: false,
        }),
      ])
    ).start();
  });

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Image
        source={require("../../../../assets/images/SplashScreenBackground.png")}
        style={styles.backgroundImage}
        resizeMode="cover"
      />

      <Image
        source={require("../../../../assets/images/BgHearts.png")}
        style={styles.heartsImage}
        resizeMode="cover"
      />

      <View style={styles.content}>
        <Animated.Text
          style={[
            styles.title,
            {
              opacity: titleOpacity,
            },
          ]}
        >
          Book App
        </Animated.Text>

        <Animated.Text
          style={[
            styles.subtitle,
            {
              opacity: subtitleOpacity,
            },
          ]}
        >
          Welcome to Book App
        </Animated.Text>

        <View style={styles.progressBarContainer}>
          <View style={styles.progressBarTrack}>
            <Animated.View
              style={[
                styles.progressBarFill,
                {
                  width: progressWidth,
                },
              ]}
            />
          </View>
        </View>
      </View>
    </View>
  );
};
