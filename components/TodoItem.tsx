import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScaleDecorator, RenderItemParams } from 'react-native-draggable-flatlist';
import Animated, { FadeInDown, FadeOutRight, Layout } from 'react-native-reanimated';
import { Todo, Theme } from './types';

type TodoItemProps = RenderItemParams<Todo> & {
  theme: Theme;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function TodoItem({ item, drag, isActive, theme, onToggle, onDelete }: TodoItemProps) {
  return (
    <ScaleDecorator>
      <Animated.View
        entering={FadeInDown}
        exiting={FadeOutRight}
        layout={Layout.springify()}
        style={[styles.container, { borderBottomColor: theme.border, backgroundColor: theme.card }]}
      >
        <TouchableOpacity
          onLongPress={drag}
          disabled={isActive}
          onPress={() => onToggle(item._id)}
          style={styles.checkCircle}
        >
          <View style={[styles.circle, item.completed && styles.circleChecked, { borderColor: theme.border }]}>
            {item.completed && <Ionicons name="checkmark" size={14} color="#fff" />}
          </View>
        </TouchableOpacity>
        <Text style={[styles.text, { color: theme.text }, item.completed && styles.completed]}>
          {item.text}
        </Text>
        <TouchableOpacity onPress={() => onDelete(item._id)}>
          <Ionicons name="close" size={20} color={theme.icon} />
        </TouchableOpacity>
      </Animated.View>
    </ScaleDecorator>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  checkCircle: {
    marginRight: 12,
  },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleChecked: {
    borderWidth: 0,
    backgroundColor: '#5e97f6',
  },
  text: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'JosefinSans_400Regular',
  },
  completed: {
    textDecorationLine: 'line-through',
    opacity: 0.5,
  },
});
