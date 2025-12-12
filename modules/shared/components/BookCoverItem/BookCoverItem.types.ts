export interface BookCoverItemProps {
  item: { id: number; cover_url: string };
  snapInterval: number;
  onPress: (bookId: number) => void;
}
