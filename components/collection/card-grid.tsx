import { CardType } from "../../lib/types/card";
import { FlatList, View } from "react-native";
import { Card } from "../card";


type CardGridType = {
  cards: CardType[];
  onCardPress: (card: CardType) => void;
}

export default function CardGrid({cards, onCardPress}: CardGridType) {
  return (
    <FlatList
      data={cards}
      numColumns={2}
      keyExtractor={(item) => item.id.toString()}
      columnWrapperStyle={{
        justifyContent: "center", gap: 24
      }}
      renderItem={({ item }) => (
        <View style={{ margin: 4, alignItems: "center"
         }}>
          <Card 
            {...item}
            size="grid"
            onPress={() => onCardPress(item)}
          />
        </View>
      )}
      scrollEnabled={false}
    />
  );
}