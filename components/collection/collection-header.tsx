import { CollectionType } from "@/app/types/collection-header";
import { StyleSheet, View } from 'react-native';
import { ThemedText } from "../themed-text";

export default function CollectionHeader({name, totalCards, color, icon: Icon}: CollectionType){
    return(
        <View style={styles.container}>
            <ThemedText style={styles.name}>{name}</ThemedText>
            <View style={styles.counterContainer}>
                <ThemedText style={styles.icon}>
                  <Icon width={22} height={22} />
                </ThemedText>
                <ThemedText style={styles.counterContainer}>{totalCards}</ThemedText>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 20,
  },

  name: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000',
  },

  counterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },

  icon: {
    fontSize: 18,
    marginRight: 6,
  },

  counterText: {
    fontSize: 14,
    fontWeight: '500',
  },
});