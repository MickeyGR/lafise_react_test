import { StyleSheet, View } from 'react-native'

const HorizontalLine = () => {
  return (
    <View style={styles.line} />
  )
}

export default HorizontalLine

const styles = StyleSheet.create({
  line: {
    width: "100%",
    height: 1,
    backgroundColor: "#CACFD8",
  },
})