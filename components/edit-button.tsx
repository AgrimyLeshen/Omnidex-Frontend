import { Pressable, StyleSheet, View } from 'react-native';
import { ThemedText } from './themed-text';

type EditButtonType = {
  isEditMode: boolean;
  onPress: () => void;
};

export default function EditButton({isEditMode, onPress}: EditButtonType) {

    return (
      <Pressable onPress={onPress}>
        <View style={styles.container}>
            <ThemedText style={styles.content}>
                {isEditMode ? 'done' : 'edit'}
            </ThemedText>
        </View>
      </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        width: 70,
        height: 30,
        backgroundColor: '#ffffff',
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 25,
        borderColor: "#BDCAD6"
    },
    content: {
        fontSize: 14,
        fontWeight: '700',
        color: '#000000'
    }
})

