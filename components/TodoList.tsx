import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import DraggableFlatList from 'react-native-draggable-flatlist';
import TodoItem from './TodoItem';
import { Todo, Theme } from './types';

type TodoListProps = {
  todos: Todo[];
  theme: Theme;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onReorder: (data: Todo[]) => void;
  itemsLeft: number;
  onClearCompleted: () => void;
};

export default function TodoList({ todos, theme, onToggle, onDelete, onReorder, itemsLeft, onClearCompleted }: TodoListProps) {
  return (
    <View style={[styles.container, { backgroundColor: theme.card }]}>
      <DraggableFlatList
        data={todos}
        keyExtractor={(item) => item._id}
        renderItem={(props) => <TodoItem {...props} theme={theme} onToggle={onToggle} onDelete={onDelete} />}
        onDragEnd={({ data }) => onReorder(data)}
      />
      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: theme.muted }]}>{itemsLeft} items left</Text>
        <TouchableOpacity onPress={onClearCompleted}>
          <Text style={[styles.footerText, { color: theme.muted }]}>Clear Completed</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 3,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
  },
  footerText: {
    fontSize: 13,
    fontFamily: 'JosefinSans_400Regular',
  },
});
