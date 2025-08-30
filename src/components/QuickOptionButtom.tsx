import { PropsWithChildren } from 'react';
import { Pressable, Text, StyleSheet, View } from 'react-native';

interface Props extends PropsWithChildren {
  title: string;
  onPress: () => void
  backgroundColor: string
}

export default function ImageButton({ title, backgroundColor, children, onPress }: Props) {
  return (
    <View style={styles.container}>
      <Pressable style={({ pressed }) => ([
        { backgroundColor: backgroundColor, },
        styles.quickOptionButtom
      ]
      )}
        onPress={onPress}
      >
        {children}
      </Pressable>
      <Text numberOfLines={2} adjustsFontSizeToFit style={styles.text} >{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    width: 65,
    alignItems: 'center',
  },
  quickOptionButtom: {
    width: 55,
    height: 55,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16
  },
  text: {
    fontFamily: 'Poppins',
    fontWeight: '400',
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    color: '#6D6D6D',
    marginTop: 8,
  }
});