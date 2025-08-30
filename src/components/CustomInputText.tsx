import { Image, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native'

interface Props extends TextInputProps {
  labelTitle: string;
}

const CustomInputText = ({labelTitle, ...rest}: Props) => {
  return (
    <>
      <Text style={styles.label}>{ labelTitle }</Text>
      <View style={styles.inputContainer}>
        <TextInput style={styles.input} {...rest} />
        <Image
          source={require("../../assets/edit.png")}
          style={styles.icon}
        />
      </View>
    </>
  )
}

export default CustomInputText

const styles = StyleSheet.create({
  label: { fontSize: 14, fontWeight: '500', marginBottom: 5, color: '#181B25' },
  input: {
    fontSize: 16,
    width: '90%'
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: "#A9A9A9",
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginBottom: 30,
    width: "100%",
  },
  icon: {
    width: 20,
    height: 20,
    marginLeft: 8,
    tintColor: "#181B25",
  },
})