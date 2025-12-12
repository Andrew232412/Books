import { StyleSheet } from "react-native";
import { theme } from "@shared/theme";

export const styles = StyleSheet.create({
  container: {
    marginRight: 8,
  },
  imageContainer: {
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: theme.color.lightGray2,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  title: {
    marginTop: 8,
    ...theme.typography.semiBold16,
    color: theme.color.white,
    opacity: 0.7,
  },
});
