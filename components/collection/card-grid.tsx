import { cards } from "@/constants/dummyCards";
import { FlatList, View } from "react-native";
import { Card } from "../card";

export default function CardGrid() {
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
          />
        </View>
      )}
      scrollEnabled={false}
    />
  );
}