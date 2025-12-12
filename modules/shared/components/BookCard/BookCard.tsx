import React from "react";
import { View, Text, Image, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { BookCardProps } from "./BookCard.types";
import { styles } from "./BookCard.styles";

export const BookCard: React.FC<BookCardProps> = ({
  book,
  width = 120,
  height = 150,
}) => {
  const router = useRouter();

  const handlePress = () => {
    router.push(`/details/${book.id}`);
  };

  return (
    <Pressable onPress={handlePress} style={[styles.container, { width }]}>
      <View style={[styles.imageContainer, { width, height }]}>
        <Image
          source={{ uri: book.cover_url }}
          style={styles.image}
          resizeMode="cover"
        />
      </View>
      <Text style={styles.title} numberOfLines={2}>
        {book.name}
      </Text>
    </Pressable>
  );
};
