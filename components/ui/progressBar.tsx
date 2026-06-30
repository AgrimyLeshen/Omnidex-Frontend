import { StyleSheet, View } from "react-native";

type ProgressBar = {
    progress: number
    isTaskDone: boolean
}
function ProgressBar({progress, isTaskDone}: ProgressBar) {
    return(
        <View
          testID="progress-container"
          style={isTaskDone ? styles.isDone : styles.isNotDone}>
            <View 
              testID="progress-bar"
              style={[isTaskDone ? styles.progressisDone : styles.progress, { width: `${progress}%`}]} />
        </View>
    );
}

const styles = StyleSheet.create({
  isNotDone: {
    width: '100%',
    height: 10,
    backgroundColor: '#CCC',
    borderColor: '#0AF',
    borderWidth: 1.5,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progress: {
    height: 10,
    backgroundColor: '#0AF',
  },

  progressisDone: {
    height: 10,
    backgroundColor: 'rgb(126, 232, 102)',
  },

  isDone: {
    width: '100%',
    height: 10,
    backgroundColor: '#CCC',
    borderColor: 'rgb(126, 232, 102)',
    borderWidth: 1.5,
    borderRadius: 3,
    overflow: 'hidden',
  }
});

export default ProgressBar;