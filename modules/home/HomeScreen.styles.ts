import { StyleSheet } from "react-native";
import { theme } from "@shared/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.color.darkGray,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 48,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.color.darkGray,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
  },
  headerTitle: {
    ...theme.typography.bold28,
    color: theme.color.pink,
  },
  errorText: {
    ...theme.typography.bold18,
    color: theme.color.white,
    marginBottom: 8,
  },
  errorSubtext: {
    ...theme.typography.regular14,
    color: theme.color.gray2,
    textAlign: "center",
    paddingHorizontal: 40,
  },
  bottomPadding: {
    height: 40,
  },
});
