import { StyleSheet, View } from 'react-native';
import Butterfly from '../../assets/icons/Butterfly.svg';
import Circuitry from '../../assets/icons/Circuitry.svg';
import Diamond from '../../assets/icons/Diamond.svg';
import Gears from '../../assets/icons/Gears.svg';
import Hamburger from '../../assets/icons/Hamburger.svg';
import Leaf from '../../assets/icons/Leaf.svg';
import PawPrint from '../../assets/icons/PawPrint.svg';
import QuestionMark from '../../assets/icons/QuestionMark.svg';
import Shapes from '../../assets/icons/Shapes.svg';
import CategoryButton from './category-button';

export default function CategoryGrid(){
    return(
        <View style = {styles.container}>
            <CategoryButton
                name = "Pflanzen"
                color = "#81D244"
                icon = {Leaf}
            />
            <CategoryButton
                name = "Tiere"
                color = "#E96E35"
                icon = {PawPrint}
            />
            <CategoryButton
                name = "Insekten"
                color = "#CFDA4F"
                icon = {Butterfly}
            />
            <CategoryButton
                name = "Nahrung"
                color = "#DA5454"
                icon = {Hamburger}
            />
            <CategoryButton
                name = "Technik"
                color = "#4C65D0"
                icon = {Circuitry}
            />
            <CategoryButton
                name = "Mechanik"
                color = "#7B3D3E"
                icon = {Gears}
            />
            <CategoryButton
                name = "Gestein"
                color = "#E17DCD"
                icon = {Diamond}
            />
            <CategoryButton
                name = "Unbekannt"
                color = "#B1B1B1"
                icon = {QuestionMark}
            />
            <CategoryButton
                name = "Gegenstände"
                color = "#8834AC"
                icon = {Shapes}
            />
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',

    borderRadius: 28,

    paddingVertical: 18,
    paddingHorizontal: 12,

    flexDirection: 'row',
    flexWrap: 'wrap',

    justifyContent: 'space-evenly',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,

    elevation: 4,
  },
});