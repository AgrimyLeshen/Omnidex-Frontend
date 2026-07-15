import { SortOption } from "../../lib/types/sort-options";
import Arrow from "@/assets/icons/Arrow.svg";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { ThemedText } from "../themed-text";

type Props = {
  value: SortOption;
  onChange: (value: SortOption) => void;
};

export default function SortDropdown({value,onChange,}: Props) {

  const [open, setOpen] = useState(false);

  return (
    <View style={styles.container}>
        <Pressable
            testID="sort-button"
            style={styles.button}
            onPress={() => setOpen(prev => !prev)}
        >
            <ThemedText>
            {value === "newest"
                ? "Neueste"
                : "Alphabetisch"}
            </ThemedText>
            <Arrow
                width={14}
                height={14}
                style={{transform: [{ rotate: open ? "90deg" : "0deg" }]}}
            />
        </Pressable>

        {open && (
            <View style={styles.dropdown}>
                <Pressable
                    onPress={() => {
                    onChange("newest");
                    setOpen(false);
                    }}
                >
                    <ThemedText>Neueste</ThemedText>
                </Pressable>

                <Pressable
                    onPress={() => {
                    onChange("name-asc");
                    setOpen(false);
                    }}
                >
                    <ThemedText>Alphabetisch</ThemedText>
                </Pressable>
            </View>
        )}
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        position: "relative"
    },

    button: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",

        backgroundColor: "#fff",
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 12
    },

    dropdown: {
        position: "absolute",
        top: 64,
        left: 0,
        right: 0,

        backgroundColor: "#fff",
        borderRadius: 16,

        padding: 12,
        flexDirection: "column",
        gap: 20,

        zIndex: 100,
        elevation: 10
    },
});