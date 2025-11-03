import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Theme } from './types';

type TodoInputProps = {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
  theme: Theme;
};

export default function TodoInput({ value, onChangeText, onSubmit, theme }: TodoInputProps) {
  return (
    <View style={[styles.container, { backgroundColor: theme.card }]}>
      <TouchableOpacity style={styles.checkCircle}>
        <View style={[styles.circle, { borderColor: theme.border }]} />
      </TouchableOpacity>
      <TextInput
        style={[styles.input, { color: theme.text }]}
        placeholder="Create a new todo..."
        placeholderTextColor={theme.placeholder}
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 5,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 3,
  },
  checkCircle: {
    marginRight: 12,
  },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'JosefinSans_400Regular',
    outlineWidth: 0,
  },
});
