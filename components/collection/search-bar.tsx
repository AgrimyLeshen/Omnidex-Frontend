import SearchIcon from "@/assets/icons/Search.svg";
import { StyleSheet, TextInput, View } from "react-native";

type SearchBarType = {
  value: string;
  onChangeText: (text: string) => void;
  onClose: () => void;
};
type SearchButtonType = {
  onPress: () => void;
};

export default function SearchBar({value, onChangeText, onClose}: SearchBarType){

    return(
            <View style={styles.container}>
                <SearchIcon width={20} height={20}/>
                <TextInput
                    autoFocus
                    placeholder="search card"
                    value={value}
                    onChangeText={onChangeText}
                    style={styles.input}
                />
            </View>
    );
}

const styles = StyleSheet.create({
    container: {
        height: 40,
        backgroundColor: "#ffffff",
        borderRadius: 22,

        flexDirection: "row",
        alignItems: "center",

        paddingHorizontal: 16,
        gap: 10
    },

    input: {
        flex: 1,
        fontSize: 14,
        color: "#000000"
    }
})