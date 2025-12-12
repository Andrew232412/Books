import React, { useCallback } from "react";
import { View, Image, Pressable } from "react-native";
import { BookCoverItemProps } from "./BookCoverItem.types";
import { styles } from "./BookCoverItem.styles";

export const BookCoverItem = React.memo<BookCoverItemProps>(
  ({ item, snapInterval, onPress }) => {
    const handlePress = useCallback(() => {
      onPress(item.id);
    }, [item.id, onPress]);

    return (
      <View style={[styles.coverWrapper, { width: snapInterval }]}>
        <Pressable onPress={handlePress} style={styles.coverPressable}>
          <Image
            source={{ uri: item.cover_url }}
            style={styles.cover}
            resizeMode="cover"
          />
        </Pressable>
      </View>
    );
  },
  (prevProps, nextProps) => {
    return (
      prevProps.item.id === nextProps.item.id &&
      prevProps.snapInterval === nextProps.snapInterval
    );
  }
);

BookCoverItem.displayName = "BookCoverItem";
