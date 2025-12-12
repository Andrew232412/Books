import { StyleSheet } from "react-native";
import { theme } from "@shared/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  backgroundImage: {
    position: "absolute",
    width: "100%",
    height: "100%",
    top: 0,
    left: 0,
  },
  heartsImage: {
    position: "absolute",
    width: "100%",
    height: "100%",
    top: 0,
    left: 0,
  },
  content: {
    alignItems: "center",
    zIndex: 10,
  },
  title: {
    ...theme.typography.bold48,
    color: theme.color.lightPink,
    marginBottom: 16,
    fontFamily: "serif",
    textShadowColor: "rgba(255, 182, 193, 0.5)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 10,
  },
  subtitle: {
    ...theme.typography.regular18,
    color: theme.color.white,
    marginBottom: 40,
  },
  progressBarContainer: {
    width: 200,
    alignItems: "center",
  },
  progressBarTrack: {
    width: "100%",
    height: 4,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    borderRadius: 2,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: theme.color.white,
    borderRadius: 2,
  },
});
