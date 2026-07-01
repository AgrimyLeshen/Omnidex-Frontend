import SearchIcon from "@/assets/icons/Search.svg";
import { Pressable, StyleSheet } from "react-native";

type SearchButtonType = {
  onPress: () => void;
};

export default function SearchButton({ onPress }: SearchButtonType) {
    return (
        <Pressable
        testID="search-button"
        style={styles.container}
        onPress={onPress}
        >
        <SearchIcon width={24} height={24} />
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        width: 70,
        height: 40,

        backgroundColor: "#ffffff",
        borderRadius: 24,

        justifyContent: "center",
        alignItems: "center"
    },
});