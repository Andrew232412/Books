import { Dimensions } from "react-native";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export const CAROUSEL_HEIGHT = 220;
export const HORIZONTAL_PADDING = 20;
export const SLIDE_WIDTH = SCREEN_WIDTH - HORIZONTAL_PADDING * 2;
export const AUTO_SCROLL_INTERVAL = 3000; // 3 seconds
