import React from "react";
import { View, Text, ScrollView } from "react-native";
import { BookCard } from "../BookCard";
import { BookSectionProps } from "./BookSection.types";
import { styles } from "./BookSection.styles";

export const BookSection: React.FC<BookSectionProps> = ({ title, books }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </ScrollView>
    </View>
  );
};
