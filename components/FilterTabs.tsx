import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Filter, Theme } from './types';

type FilterTabsProps = {
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
  theme: Theme;
};

export default function FilterTabs({ filter, onFilterChange, theme }: FilterTabsProps) {
  const filters: Filter[] = ['All', 'Active', 'Completed'];

  return (
    <View style={[styles.container, { backgroundColor: theme.card }]}>
      {filters.map((f) => (
        <TouchableOpacity key={f} onPress={() => onFilterChange(f)}>
          <Text style={[styles.text, { color: filter === f ? '#3a7bfd' : theme.muted }]}>
            {f}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    padding: 16,
    borderRadius: 5,
    marginTop: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 3,
  },
  text: {
    fontSize: 14,
    fontFamily: 'JosefinSans_700Bold',
  },
});
