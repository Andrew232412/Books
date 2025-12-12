import React, {
  useState,
  useRef,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
  useWindowDimensions,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { FirebaseService } from "@shared/services";
import { useFirebaseData } from "@shared/hooks";
import { BookCoverItem } from "@shared/components";
import { theme } from "@shared/theme";
import { styles } from "./DetailsScreen.styles";

export const DetailsScreen = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { data, loading } = useFirebaseData();
  const { width: windowWidth } = useWindowDimensions();
  const carouselRef = useRef<FlatList>(null);
  const scrollViewRef = useRef<ScrollView>(null);
  const snapInterval = windowWidth;
  const isScrollingRef = useRef(false);

  const initialBookId = typeof id === "string" ? parseInt(id) : 0;
  const [selectedBookId, setSelectedBookId] = useState<number>(initialBookId);

  useEffect(() => {
    const newBookId = typeof id === "string" ? parseInt(id) : 0;
    if (newBookId) {
      setSelectedBookId((prevId) => {
        if (prevId !== newBookId) {
          return newBookId;
        }
        return prevId;
      });
    }
  }, [id]);

  const book = useMemo(
    () => (data ? FirebaseService.getBookById(selectedBookId) : null),
    [data, selectedBookId]
  );

  const carouselBooks = useMemo(
    () =>
      data && data.details_carousel
        ? FirebaseService.getBooksByIds(data.details_carousel)
        : [],
    [data]
  );

  const youWillLikeBooks = useMemo(
    () =>
      data
        ? FirebaseService.getBooksByIds(data.you_will_like_section).filter(
            (b) => b.id !== selectedBookId
          )
        : [],
    [data, selectedBookId]
  );

  useEffect(() => {
    if (!data || !carouselBooks.length || isScrollingRef.current) return;

    const index = carouselBooks.findIndex((b) => b.id === selectedBookId);
    if (index >= 0 && carouselRef.current) {
      requestAnimationFrame(() => {
        if (carouselRef.current && !isScrollingRef.current) {
          isScrollingRef.current = true;
          carouselRef.current.scrollToIndex({
            index,
            animated: true,
          });
          setTimeout(() => {
            isScrollingRef.current = false;
          }, 300);
        }
      });
    }
  }, [selectedBookId, carouselBooks, data]);

  useEffect(() => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({
        y: 0,
        animated: true,
      });
    }
  }, [selectedBookId]);

  const handleBookSelect = useCallback((bookId: number) => {
    setSelectedBookId((prevId) => {
      if (prevId !== bookId) {
        return bookId;
      }
      return prevId;
    });
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: { id: number; cover_url: string } }) => (
      <BookCoverItem
        item={item}
        snapInterval={snapInterval}
        onPress={handleBookSelect}
      />
    ),
    [snapInterval, handleBookSelect]
  );

  const keyExtractor = useCallback(
    (item: { id: number }) => item.id.toString(),
    []
  );

  const getItemLayout = useCallback(
    (_data: any, index: number) => ({
      length: snapInterval,
      offset: snapInterval * index,
      index,
    }),
    [snapInterval]
  );

  const handleMomentumScrollEnd = useCallback(
    (event: any) => {
      const offsetX = event.nativeEvent.contentOffset.x;
      const index = Math.round(offsetX / snapInterval);
      const newBookId = carouselBooks[index]?.id;
      if (newBookId) {
        isScrollingRef.current = false;
        setSelectedBookId((prevId) => {
          if (prevId !== newBookId) {
            return newBookId;
          }
          return prevId;
        });
      }
    },
    [snapInterval, carouselBooks]
  );

  if (loading || !data) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={theme.color.pink} />
      </View>
    );
  }

  if (!book) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Book not found</Text>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={[
            theme.color.gradientDark1,
            theme.color.gradientDark2,
            theme.color.gradientDark3,
          ]}
          locations={[0, 0.5, 1]}
          style={styles.topSection}
        >
          <Pressable onPress={() => router.back()} style={styles.backButtonTop}>
            <Ionicons name="arrow-back" size={24} color={theme.color.white} />
          </Pressable>

          <FlatList
            ref={carouselRef}
            data={carouselBooks}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={keyExtractor}
            snapToInterval={snapInterval}
            snapToAlignment="center"
            decelerationRate="fast"
            onMomentumScrollEnd={handleMomentumScrollEnd}
            renderItem={renderItem}
            contentContainerStyle={styles.coversCarousel}
            getItemLayout={getItemLayout}
            initialScrollIndex={
              carouselBooks.length > 0
                ? Math.max(
                    0,
                    carouselBooks.findIndex((b) => b.id === selectedBookId)
                  )
                : 0
            }
            onScrollToIndexFailed={(info) => {
              const wait = new Promise((resolve) => setTimeout(resolve, 500));
              wait.then(() => {
                carouselRef.current?.scrollToIndex({
                  index: info.index,
                  animated: false,
                });
              });
            }}
            removeClippedSubviews={true}
            maxToRenderPerBatch={5}
            updateCellsBatchingPeriod={50}
            windowSize={5}
            initialNumToRender={3}
          />

          <Text key={`title-${book.id}`} style={styles.title}>
            {book.name}
          </Text>
          <Text key={`author-${book.id}`} style={styles.author}>
            {book.author}
          </Text>
        </LinearGradient>

        <View key={`middle-${book.id}`} style={styles.middleSection}>
          <View style={styles.statsContainer}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{book.views}</Text>
              <Text style={styles.statLabel}>Readers</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statValue}>{book.likes}</Text>
              <Text style={styles.statLabel}>Likes</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statValue}>{book.quotes}</Text>
              <Text style={styles.statLabel}>Quotes</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <View style={styles.genreRow}>
                <Text style={styles.statValue}>{book.genre}</Text>
              </View>
              <Text style={styles.statLabel}>Genre</Text>
            </View>
          </View>

          <View style={styles.sectionDivider} />

          <View style={styles.summaryContainer}>
            <Text style={styles.summaryTitle}>Summary</Text>
            <Text key={`summary-${book.id}`} style={styles.summary}>
              {book.summary}
            </Text>
          </View>

          <View style={styles.sectionDivider} />

          {youWillLikeBooks.length > 0 && (
            <View style={styles.youWillLikeContainer}>
              <Text style={styles.youWillLikeTitle}>You will also like</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.booksScrollContent}
              >
                {youWillLikeBooks.slice(0, 3).map((b) => (
                  <Pressable
                    key={b.id}
                    style={styles.bookCardWrapper}
                    onPress={(e) => {
                      e.stopPropagation();
                      handleBookSelect(b.id);
                    }}
                  >
                    <View style={styles.bookCardImageContainer}>
                      <Image
                        source={{ uri: b.cover_url }}
                        style={styles.bookCardImage}
                        resizeMode="cover"
                      />
                    </View>
                    <Text style={styles.bookCardTitle} numberOfLines={2}>
                      {b.name}
                    </Text>
                  </Pressable>
                ))}
              </ScrollView>
            </View>
          )}
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.readNowButton}
            onPress={() => {}}
            activeOpacity={0.7}
          >
            <Text style={styles.readNowButtonText}>Read Now</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};
