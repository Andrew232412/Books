import { StyleSheet, Dimensions } from "react-native";
import { theme } from "@shared/theme";

const { height: windowHeight } = Dimensions.get("window");

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.color.white,
  },
  scrollView: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.color.darkGray2,
  },
  topSection: {
    paddingBottom: 32,
    alignItems: "center",
    marginTop: -windowHeight,
    paddingTop: windowHeight + 48,
  },
  backButtonTop: {
    position: "absolute",
    left: 20,
    zIndex: 10,
    padding: 8,
    top: windowHeight + 64,
  },
  backButton: {
    marginTop: 20,
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: theme.color.pink,
    borderRadius: 8,
  },
  backButtonText: {
    ...theme.typography.semiBold16,
    color: theme.color.white,
  },
  coversCarousel: {
    paddingVertical: 40,
    paddingBottom: 24,
  },
  title: {
    ...theme.typography.bold32,
    color: theme.color.white,
    marginBottom: 8,
    textAlign: "center",
    paddingHorizontal: 20,
  },
  author: {
    ...theme.typography.regular18,
    color: theme.color.white,
    opacity: 0.9,
    textAlign: "center",
  },
  middleSection: {
    backgroundColor: theme.color.white,
    paddingTop: 24,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -20,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  sectionDivider: {
    height: 1,
    backgroundColor: theme.color.lightGray,
    marginHorizontal: 16,
  },
  stat: {
    flex: 1,
    alignItems: "center",
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: theme.color.lightGray2,
  },
  statValue: {
    ...theme.typography.bold18,
    color: theme.color.black,
    marginBottom: 4,
  },
  statLabel: {
    ...theme.typography.regular12,
    color: theme.color.gray,
  },
  genreRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  summaryContainer: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 24,
  },
  summaryTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: theme.color.black,
    marginBottom: 16,
  },
  summary: {
    fontSize: 16,
    color: theme.color.darkGrayText,
    lineHeight: 24,
  },
  youWillLikeContainer: {
    paddingTop: 24,
    paddingBottom: 0,
  },
  youWillLikeTitle: {
    ...theme.typography.bold24,
    color: theme.color.black,
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  booksScrollContent: {
    paddingHorizontal: 20,
  },
  bookCardWrapper: {
    marginRight: 16,
    width: 100,
  },
  bookCardImageContainer: {
    width: 100,
    height: 150,
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: theme.color.lightGray2,
  },
  bookCardImage: {
    width: "100%",
    height: "100%",
  },
  bookCardTitle: {
    marginTop: 8,
    ...theme.typography.regular12,
    color: theme.color.black,
    textAlign: "center",
  },
  buttonContainer: {
    paddingHorizontal: 50,
    paddingTop: 24,
    paddingBottom: 20,
    backgroundColor: theme.color.white,
  },
  readNowButton: {
    backgroundColor: theme.color.pinkButton,
    borderRadius: 30,
    paddingVertical: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  readNowButtonText: {
    ...theme.typography.bold18,
    color: theme.color.white,
  },
  errorText: {
    ...theme.typography.bold18,
    color: theme.color.white,
    marginBottom: 16,
  },
});
