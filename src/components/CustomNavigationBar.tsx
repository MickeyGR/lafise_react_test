
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';


const CustomNavigationBar = () => {
  const tabs = [
    { name: 'Inicio', icon: 'home-outline', iconActive: 'home', image: (<Image source={require('../../assets/home_Icon.png')}/>) },
    { name: 'Operaciones', icon: 'swap-horizontal-outline', iconActive: 'swap-horizontal', image: (<Image source={require('../../assets/arrow_Icon.png')}/>) },
    { name: 'Productos', icon: 'grid-outline', iconActive: 'grid', image: (<Image source={require('../../assets/fiance_Icon.png')}/>) },
  ];

  return (
    <View style={styles.navContainer}>
      {tabs.map((tab) => {

        return (
          <TouchableOpacity
            key={tab.name}
            style={styles.tabButton}
          >
            {tab.image}
            <Text style={[styles.tabLabel]}>
              {tab.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  navContainer: {
    flexDirection: 'row',
    height: 60,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabLabel: {
    fontSize: 12,
    marginTop: 4,
  },
});

export default CustomNavigationBar;