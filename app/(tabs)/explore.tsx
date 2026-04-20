import { Card } from '@/components/card';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';


export default function TabTwoScreen() {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <ScrollView>
          <Card 
            nameHeading='MysteriösesWesen' 
            number='00001'
            img="https://i.redd.it/the-among-us-with-big-lips-its-an-edited-version-of-the-v0-v19gmjw2poue1.png?width=720&format=png&auto=webp&s=7a0d8176fc9833e86a1c1eb0e378d7bd315908ba"
            description='Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet'
          />
          <Card 
            nameHeading='MysteriösesWesen' 
            number='00001'
            img="https://i.redd.it/the-among-us-with-big-lips-its-an-edited-version-of-the-v0-v19gmjw2poue1.png?width=720&format=png&auto=webp&s=7a0d8176fc9833e86a1c1eb0e378d7bd315908ba"
            description='Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet'
          />
          <Card 
            nameHeading='MysteriösesWesen' 
            number='00001'
            img="https://i.redd.it/the-among-us-with-big-lips-its-an-edited-version-of-the-v0-v19gmjw2poue1.png?width=720&format=png&auto=webp&s=7a0d8176fc9833e86a1c1eb0e378d7bd315908ba"
            description='Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet'
          />
          <Card 
            nameHeading='MysteriösesWesen' 
            number='00001'
            img="https://i.redd.it/the-among-us-with-big-lips-its-an-edited-version-of-the-v0-v19gmjw2poue1.png?width=720&format=png&auto=webp&s=7a0d8176fc9833e86a1c1eb0e378d7bd315908ba"
             description='Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet'
          />
          <Card 
            nameHeading='MysteriösesWesen' 
            number='00001'
            img="https://i.redd.it/the-among-us-with-big-lips-its-an-edited-version-of-the-v0-v19gmjw2poue1.png?width=720&format=png&auto=webp&s=7a0d8176fc9833e86a1c1eb0e378d7bd315908ba"
             description='Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet'
            
          />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
});
