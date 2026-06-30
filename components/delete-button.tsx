import { Pressable, StyleSheet, View } from 'react-native';

type DeleteButtonType = {
    Icon: React.ComponentType<any>;
    handlePress?: () => void;
}

export default function DeleteButton({Icon, handlePress}: DeleteButtonType) {
    
    return (
      <Pressable onPress={handlePress}>
        <View style={styles.button}>
          <Icon width={34} height={34} />
        </View>
      </Pressable>
    );
}

const styles = StyleSheet.create({
  button: {
    width: 50,
    height: 50,
    borderRadius: 90,
    backgroundColor: '#FF0C0C',

    justifyContent: 'center',
    alignItems: 'center',
  }
})