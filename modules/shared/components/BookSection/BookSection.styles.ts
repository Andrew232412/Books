import { StyleSheet } from "react-native";
import { theme } from "@shared/theme";

export const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  title: {
    ...theme.typography.semiBold18,
    color: theme.color.white,
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
});
