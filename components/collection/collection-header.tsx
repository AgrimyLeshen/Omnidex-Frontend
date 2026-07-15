import { CollectionType } from "../../lib/types/collection-header";
import { CATEGORIES } from "@/constants/categories";
import { StyleSheet, View } from 'react-native';
import { ThemedText } from "../themed-text";

export default function CollectionHeader({name, totalCards, icon: Icon, category}: CollectionType){

  const theme = CATEGORIES[category];
  
    return(
        <View testID="collection-header" style={styles.container}>
            <View testID="name-box" style={[styles.namebox, {borderColor: theme.colors.primary}]}>
              <ThemedText style={styles.name}>{name}</ThemedText>
            </View>
            <View style={styles.counterContainer}>
                <ThemedText style={styles.icon}>
                  <Icon testID="collection-icon" width={22} height={22} />
                </ThemedText>
                <ThemedText style={styles.counterContainer}>{totalCards}</ThemedText>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center'
  },

  namebox: {
    width: 340,
    height: 50,
    borderRadius: 28,
    backgroundColor: '#ffffff',
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },

  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000000'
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