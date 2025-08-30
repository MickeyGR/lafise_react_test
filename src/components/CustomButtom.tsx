import { Pressable, PressableProps, StyleSheet, Text, View } from 'react-native'
import HorizontalLine from './HorizontalLine';

interface Props extends PressableProps {
  title: string;
}

const CustomButtom = ({ title, ...rest }: Props) => {
  return (
    <>
      <HorizontalLine/>
      <View style={styles.buttonContainer}>
        <Pressable
          {...rest}
          style={({pressed}) => [
            styles.button,
            rest.disabled
            ? { backgroundColor: "#EFF2F5" }
            : { backgroundColor: "#018765" },
            pressed
            ? { opacity: 0.7 }
            : { opacity: 1 }
          ]}
        >
          <Text style={[styles.title, rest.disabled ? {color: '#CACFD8'} : {color: 'white'}]}>{ title }</Text>
        </Pressable>
      </View>
    </>
  )
}

export default CustomButtom

const styles = StyleSheet.create({
  buttonContainer: {
    flex: 0.15,
    backgroundColor: 'white',
    paddingTop: 15,
    alignItems: 'center'
  },
  button: {
    borderRadius: 40,
    paddingHorizontal: 8,
    paddingVertical: 16,
    width: '90%',
    display: 'flex',
    alignItems: 'center',
    marginBottom: 50
  },
  title: {
    fontSize: 16
  }
})