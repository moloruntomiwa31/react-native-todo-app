import { useState, useEffect } from "react";
import { View, Text, StyleSheet, StatusBar } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import Header from "../components/Header";
import TodoInput from "../components/TodoInput";
import TodoList from "../components/TodoList";
import FilterTabs from "../components/FilterTabs";
import { Todo, Filter } from "../components/types";
import { lightTheme, darkTheme } from "../components/theme";

export default function Index() {
	const [isDark, setIsDark] = useState(false);
	const [todos, setTodos] = useState<Todo[]>([]);
	const [input, setInput] = useState("");
	const [filter, setFilter] = useState<Filter>("All");
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		loadData();
	}, []);

	useEffect(() => {
		if (!isLoading) {
			saveData();
		}
	}, [todos, isDark]);

	const loadData = async () => {
		try {
			const [savedTodos, savedTheme] = await Promise.all([
				AsyncStorage.getItem("todos"),
				AsyncStorage.getItem("theme"),
			]);
			if (savedTodos) setTodos(JSON.parse(savedTodos));
			if (savedTheme) setIsDark(savedTheme === "dark");
		} catch (e) {}
		setIsLoading(false);
	};

	const saveData = async () => {
		try {
			await Promise.all([
				AsyncStorage.setItem("todos", JSON.stringify(todos)),
				AsyncStorage.setItem("theme", isDark ? "dark" : "light"),
			]);
		} catch (e) {}
	};

	const theme = isDark ? darkTheme : lightTheme;

	const addTodo = () => {
		if (input.trim()) {
			setTodos([
				{ id: Date.now().toString(), text: input, completed: false },
				...todos,
			]);
			setInput("");
		}
	};

	const toggleTodo = (id: string) => {
		setTodos(
			todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
		);
	};

	const deleteTodo = (id: string) => {
		setTodos(todos.filter((t) => t.id !== id));
	};

	const clearCompleted = () => {
		setTodos(todos.filter((t) => !t.completed));
	};

	const filteredTodos = todos.filter((t) => {
		if (filter === "Active") return !t.completed;
		if (filter === "Completed") return t.completed;
		return true;
	});

	const itemsLeft = todos.filter((t) => !t.completed).length;

	const handleReorder = (data: Todo[]) => {
		if (filter === "All") setTodos(data);
		else {
			const updated = [...todos];
			data.forEach((item, idx) => {
				const origIdx = updated.findIndex((t) => t.id === item.id);
				if (origIdx !== -1) {
					updated.splice(origIdx, 1);
					updated.splice(idx, 0, item);
				}
			});
			setTodos(updated);
		}
	};

	if (isLoading) return null;

	return (
		<GestureHandlerRootView style={{ flex: 1 }}>
			<View style={[styles.container, { backgroundColor: theme.bg }]}>
				<StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
				<Header isDark={isDark} onToggleTheme={() => setIsDark(!isDark)} />
				<View style={styles.content}>
					<TodoInput value={input} onChangeText={setInput} onSubmit={addTodo} theme={theme} />
					<TodoList
						todos={filteredTodos}
						theme={theme}
						onToggle={toggleTodo}
						onDelete={deleteTodo}
						onReorder={handleReorder}
						itemsLeft={itemsLeft}
						onClearCompleted={clearCompleted}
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
