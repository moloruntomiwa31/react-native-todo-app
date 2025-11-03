import { useState, useEffect } from "react";
import { View, Text, StyleSheet, StatusBar } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useQuery, useMutation } from "convex/react";
import { api } from "../convex/_generated/api";
import Header from "../components/Header";
import TodoInput from "../components/TodoInput";
import TodoList from "../components/TodoList";
import FilterTabs from "../components/FilterTabs";
import { Todo, Filter } from "../components/types";
import { lightTheme, darkTheme } from "../components/theme";

export default function Index() {
	const [isDark, setIsDark] = useState(false);
	const [input, setInput] = useState("");
	const [filter, setFilter] = useState<Filter>("All");

	const todos = useQuery(api.todos.list) ?? [];
	const addTodo = useMutation(api.todos.add);
	const toggleTodo = useMutation(api.todos.toggle);
	const deleteTodo = useMutation(api.todos.remove);
	const clearCompletedMutation = useMutation(api.todos.clearCompleted);
	const reorderMutation = useMutation(api.todos.reorder);

	useEffect(() => {
		loadTheme();
	}, []);

	useEffect(() => {
		saveTheme();
	}, [isDark]);

	const loadTheme = async () => {
		try {
			const savedTheme = await AsyncStorage.getItem("theme");
			if (savedTheme) setIsDark(savedTheme === "dark");
		} catch (e) {}
	};

	const saveTheme = async () => {
		try {
			await AsyncStorage.setItem("theme", isDark ? "dark" : "light");
		} catch (e) {}
	};

	const theme = isDark ? darkTheme : lightTheme;

	const handleAddTodo = () => {
		if (input.trim()) {
			addTodo({ text: input });
			setInput("");
		}
	};

	const handleToggleTodo = (id: string) => {
		toggleTodo({ id: id as any });
	};

	const handleDeleteTodo = (id: string) => {
		deleteTodo({ id: id as any });
	};

	const handleClearCompleted = () => {
		clearCompletedMutation({});
	};

	const filteredTodos = todos.filter((t) => {
		if (filter === "Active") return !t.completed;
		if (filter === "Completed") return t.completed;
		return true;
	});

	const itemsLeft = todos.filter((t) => !t.completed).length;

	const handleReorder = (data: Todo[]) => {
		reorderMutation({ ids: data.map(t => t._id) });
	};

	return (
		<GestureHandlerRootView style={{ flex: 1 }}>
			<View style={[styles.container, { backgroundColor: theme.bg }]}>
				<StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
				<Header isDark={isDark} onToggleTheme={() => setIsDark(!isDark)} />
				<View style={styles.content}>
					<TodoInput value={input} onChangeText={setInput} onSubmit={handleAddTodo} theme={theme} />
					<TodoList
						todos={filteredTodos}
						theme={theme}
						onToggle={handleToggleTodo}
						onDelete={handleDeleteTodo}
						onReorder={handleReorder}
						itemsLeft={itemsLeft}
						onClearCompleted={handleClearCompleted}
					/>
					<FilterTabs filter={filter} onFilterChange={setFilter} theme={theme} />
					<Text style={[styles.hint, { color: theme.muted }]}>Drag and drop to reorder list</Text>
				</View>
			</View>
		</GestureHandlerRootView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
	},
	content: {
		flex: 1,
		paddingHorizontal: 24,
		marginTop: -40,
	},
	hint: {
		textAlign: "center",
		marginTop: 40,
		fontSize: 13,
		fontFamily: "JosefinSans_400Regular",
	},
});
