import { StyleSheet } from "react-native";
import { theme } from "@shared/theme";
import {
  CAROUSEL_HEIGHT,
  HORIZONTAL_PADDING,
  SLIDE_WIDTH,
} from "./Carousel.constants";

export const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: HORIZONTAL_PADDING,
    marginBottom: 32,
  },
  container: {
    height: CAROUSEL_HEIGHT,
    backgroundColor: theme.color.darkGray,
    borderRadius: 16,
    overflow: "hidden",
  },
  slide: {
    width: SLIDE_WIDTH,
    height: CAROUSEL_HEIGHT,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  pagination: {
    position: "absolute",
    bottom: 16,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 4,
    backgroundColor: theme.color.lightGray3,
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: theme.color.lightPink2,
    width: 8,
    height: 8,
    borderRadius: 5,
  },
});
