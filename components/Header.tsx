import { View, Text, TouchableOpacity, ImageBackground, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type HeaderProps = {
  isDark: boolean;
  onToggleTheme: () => void;
};

export default function Header({ isDark, onToggleTheme }: HeaderProps) {
  return (
    <ImageBackground
      source={isDark ? require('../assets/dark-image.png') : require('../assets/light-image.png')}
      style={styles.header}
    >
      <View style={styles.headerContent}>
        <Text style={styles.title}>TODO</Text>
        <TouchableOpacity onPress={onToggleTheme}>
          <Ionicons name={isDark ? 'sunny' : 'moon'} size={26} color="#fff" />
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 200,
    width: '100%',
    resizeMode: 'cover',
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  title: {
    fontSize: 32,
    fontFamily: 'JosefinSans_700Bold',
    color: '#fff',
    letterSpacing: 12,
  },
});
