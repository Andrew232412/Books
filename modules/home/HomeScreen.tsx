import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, StatusBar } from "react-native";
import { useFirebaseData } from "@shared/hooks";
import { Carousel, BookSection, SplashScreen } from "@shared/components";
import { styles } from "./HomeScreen.styles";

export const HomeScreen = () => {
  const { data, loading, error } = useFirebaseData();
  const [minLoadingTimePassed, setMinLoadingTimePassed] = useState(false);

  // Ensure at least 2 seconds of splash screen
  useEffect(() => {
    const timer = setTimeout(() => {
      setMinLoadingTimePassed(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading || !minLoadingTimePassed) {
    return <SplashScreen />;
  }

  if (error || !data) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Error loading data</Text>
        <Text style={styles.errorSubtext}>
          {error?.message || "Please check Firebase configuration"}
        </Text>
      </View>
    );
  }

  const fantasyBooks = data.books.filter((book) => book.genre === "Fantasy");
  const scienceBooks = data.books.filter((book) => book.genre === "Science");
  const romanceBooks = data.books.filter((book) => book.genre === "Romance");

  const youWillLikeBooks = data.books.filter((book) =>
    data.you_will_like_section.includes(book.id)
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Library</Text>
        </View>

        {/* Top Banner Carousel */}
        {data.top_banner_slides.length > 0 && (
          <Carousel slides={data.top_banner_slides} />
        )}

        {/* New Arrivals - show first 6 books */}
        <BookSection title="New Arrivals" books={data.books.slice(0, 6)} />

        {/* Romance */}
        {romanceBooks.length > 0 && (
          <BookSection title="Romance" books={romanceBooks} />
        )}

        {/* Fantasy */}
        {fantasyBooks.length > 0 && (
          <BookSection title="Fantasy" books={fantasyBooks} />
        )}

        {/* Science */}
        {scienceBooks.length > 0 && (
          <BookSection title="Science Fiction" books={scienceBooks} />
        )}

        {/* You Will Like */}
        {youWillLikeBooks.length > 0 && (
          <BookSection title="You Will Like" books={youWillLikeBooks} />
        )}

        <View style={styles.bottomPadding} />
      </ScrollView>
    </View>
  );
};
