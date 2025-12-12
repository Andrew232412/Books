import React, { useState, useRef, useEffect, useCallback } from "react";
import { View, Image, FlatList, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { TopBannerSlide } from "@shared/types";
import { CarouselProps } from "./Carousel.types";
import { SLIDE_WIDTH, AUTO_SCROLL_INTERVAL } from "./Carousel.constants";
import { styles } from "./Carousel.styles";

export const Carousel: React.FC<CarouselProps> = ({ slides }) => {
  const router = useRouter();
  const flatListRef = useRef<FlatList>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const autoScrollTimerRef = useRef<ReturnType<typeof setInterval> | null>(
    null
  );
  const isScrollingRef = useRef(false);
  const isAutoScrollingRef = useRef(false);

  const infiniteSlides =
    slides.length > 0 ? [slides[slides.length - 1], ...slides, slides[0]] : [];

  useEffect(() => {
    if (slides.length > 0 && flatListRef.current) {
      setTimeout(() => {
        flatListRef.current?.scrollToOffset({
          offset: SLIDE_WIDTH,
          animated: false,
        });
      }, 100);
    }
  }, [slides.length]);

  useEffect(() => {
    if (slides.length <= 1) return;

    const startAutoScroll = () => {
      autoScrollTimerRef.current = setInterval(() => {
        if (!isScrollingRef.current && flatListRef.current) {
          isAutoScrollingRef.current = true;

          setActiveIndex((prevIndex) => {
            const nextIndex = prevIndex + 1;
            const targetIndex = nextIndex >= slides.length ? 0 : nextIndex;
            // Index + 1, because the first element is a duplicate of the last one
            const targetOffset = (targetIndex + 1) * SLIDE_WIDTH;

            flatListRef.current?.scrollToOffset({
              offset: targetOffset,
              animated: true,
            });

            setTimeout(() => {
              isAutoScrollingRef.current = false;
            }, 600);

            return targetIndex;
          });
        }
      }, AUTO_SCROLL_INTERVAL);
    };

    startAutoScroll();

    return () => {
      if (autoScrollTimerRef.current) {
        clearInterval(autoScrollTimerRef.current);
      }
    };
  }, [slides.length]);

  const handleScroll = useCallback(
    (event: any) => {
      const scrollPosition = event.nativeEvent.contentOffset.x;
      const index = Math.round(scrollPosition / SLIDE_WIDTH);

      if (
        infiniteSlides.length > 0 &&
        index > 0 &&
        index < infiniteSlides.length - 1
      ) {
        setActiveIndex(index - 1);
      }
    },
    [infiniteSlides.length]
  );

  const handleMomentumScrollBegin = useCallback(() => {
    isScrollingRef.current = true;
  }, []);

  const handleMomentumScrollEnd = useCallback(
    (event: any) => {
      isScrollingRef.current = false;

      if (!isAutoScrollingRef.current && slides.length > 0) {
        const scrollPosition = event.nativeEvent.contentOffset.x;
        const index = Math.round(scrollPosition / SLIDE_WIDTH);

        if (infiniteSlides.length > 0) {
          if (index === 0) {
            setTimeout(() => {
              flatListRef.current?.scrollToOffset({
                offset: slides.length * SLIDE_WIDTH,
                animated: false,
              });
              setActiveIndex(slides.length - 1);
            }, 50);
          } else if (index === infiniteSlides.length - 1) {
            setTimeout(() => {
              flatListRef.current?.scrollToOffset({
                offset: SLIDE_WIDTH,
                animated: false,
              });
              setActiveIndex(0);
            }, 50);
          }
        }
      }
    },
    [slides.length, infiniteSlides.length]
  );

  const handleSlidePress = useCallback(
    (slide: TopBannerSlide) => {
      router.push(`/details/${slide.book_id}`);
    },
    [router]
  );

  const renderItem = useCallback(
    ({ item, index }: { item: TopBannerSlide; index: number }) => (
      <Pressable onPress={() => handleSlidePress(item)} style={styles.slide}>
        <Image
          source={{ uri: item.cover }}
          style={styles.image}
          resizeMode="cover"
        />
      </Pressable>
    ),
    [handleSlidePress]
  );

  const getItemLayout = useCallback(
    (_data: any, index: number) => ({
      length: SLIDE_WIDTH,
      offset: SLIDE_WIDTH * index,
      index,
    }),
    []
  );

  const keyExtractor = useCallback(
    (item: TopBannerSlide, index: number) => `slide-${item.id}-${index}`,
    []
  );

  if (slides.length === 0) {
    return null;
  }

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <FlatList
          ref={flatListRef}
          data={infiniteSlides}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          horizontal
          showsHorizontalScrollIndicator={false}
          pagingEnabled
          snapToInterval={SLIDE_WIDTH}
          snapToAlignment="start"
          decelerationRate="fast"
          scrollEventThrottle={16}
          onScroll={handleScroll}
          onMomentumScrollBegin={handleMomentumScrollBegin}
          onMomentumScrollEnd={handleMomentumScrollEnd}
          getItemLayout={getItemLayout}
          onScrollToIndexFailed={(info) => {
            const wait = new Promise((resolve) => setTimeout(resolve, 500));
            wait.then(() => {
              flatListRef.current?.scrollToOffset({
                offset: info.index * SLIDE_WIDTH,
                animated: false,
              });
            });
          }}
        />

        <View style={styles.pagination}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[styles.dot, index === activeIndex && styles.activeDot]}
            />
          ))}
        </View>
      </View>
    </View>
  );
};
