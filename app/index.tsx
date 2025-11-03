import { useState, useEffect } from "react";
import {
	View,
	Text,
	TextInput,
	TouchableOpacity,
	StyleSheet,
	StatusBar,
	ImageBackground,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import DraggableFlatList, {
	ScaleDecorator,
	RenderItemParams,
} from "react-native-draggable-flatlist";
import Animated, {
	FadeInDown,
	FadeOutRight,
	Layout,
} from "react-native-reanimated";

type Todo = {
	id: string;
	text: string;
	completed: boolean;
};

type Filter = "All" | "Active" | "Completed";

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

	const renderItem = ({ item, drag, isActive }: RenderItemParams<Todo>) => (
		<ScaleDecorator>
			<Animated.View
				entering={FadeInDown}
				exiting={FadeOutRight}
				layout={Layout.springify()}
				style={[
					styles.todoItem,
					{ borderBottomColor: theme.border, backgroundColor: theme.card },
				]}
			>
				<TouchableOpacity
					onLongPress={drag}
					disabled={isActive}
					onPress={() => toggleTodo(item.id)}
					style={styles.checkCircle}
				>
					<View
						style={[
							styles.circle,
							item.completed && styles.circleChecked,
							{ borderColor: theme.border },
						]}
					>
						{item.completed && (
							<Ionicons name="checkmark" size={14} color="#fff" />
						)}
					</View>
				</TouchableOpacity>
				<Text
					style={[
						styles.todoText,
						{ color: theme.text },
						item.completed && styles.todoCompleted,
					]}
				>
					{item.text}
				</Text>
				<TouchableOpacity onPress={() => deleteTodo(item.id)}>
					<Ionicons name="close" size={20} color={theme.icon} />
				</TouchableOpacity>
			</Animated.View>
		</ScaleDecorator>
	);

	if (isLoading) return null;

	return (
		<GestureHandlerRootView style={{ flex: 1 }}>
			<View style={[styles.container, { backgroundColor: theme.bg }]}>
				<StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

				<ImageBackground
					source={
						isDark
							? require("../assets/dark-image.png")
							: require("../assets/light-image.png")
					}
					style={styles.header}
				>
					<View style={styles.headerContent}>
						<Text style={styles.title}>TODO</Text>
						<TouchableOpacity onPress={() => setIsDark(!isDark)}>
							<Ionicons
								name={isDark ? "sunny" : "moon"}
								size={26}
								color="#fff"
							/>
						</TouchableOpacity>
					</View>
				</ImageBackground>

				<View style={styles.content}>
					<View
						style={[styles.inputContainer, { backgroundColor: theme.card }]}
					>
						<TouchableOpacity style={styles.checkCircle}>
							<View style={[styles.circle, { borderColor: theme.border }]} />
						</TouchableOpacity>
						<TextInput
							style={[styles.input, { color: theme.text }]}
							placeholder="Create a new todo..."
							placeholderTextColor={theme.placeholder}
							value={input}
							onChangeText={setInput}
							onSubmitEditing={addTodo}
						/>
					</View>

					<View style={[styles.todoList, { backgroundColor: theme.card }]}>
						<DraggableFlatList
							data={filteredTodos}
							keyExtractor={(item) => item.id}
							renderItem={renderItem}
							onDragEnd={({ data }) => {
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
							}}
						/>

						<View style={styles.footer}>
							<Text style={[styles.footerText, { color: theme.muted }]}>
								{itemsLeft} items left
							</Text>
							<TouchableOpacity onPress={clearCompleted}>
								<Text style={[styles.footerText, { color: theme.muted }]}>
									Clear Completed
								</Text>
							</TouchableOpacity>
						</View>
					</View>

					<View style={[styles.filters, { backgroundColor: theme.card }]}>
						{(["All", "Active", "Completed"] as Filter[]).map((f) => (
							<TouchableOpacity key={f} onPress={() => setFilter(f)}>
								<Text
									style={[
										styles.filterText,
										{ color: filter === f ? "#3a7bfd" : theme.muted },
									]}
								>
									{f}
								</Text>
							</TouchableOpacity>
						))}
					</View>

					<Text style={[styles.hint, { color: theme.muted }]}>
						Drag and drop to reorder list
					</Text>
				</View>
			</View>
		</GestureHandlerRootView>
	);
}

const lightTheme = {
	bg: "#fafafa",
	card: "#fff",
	text: "#494c6b",
	muted: "#9495a5",
	border: "#e3e4f1",
	placeholder: "#9495a5",
	icon: "#494c6b",
};

const darkTheme = {
	bg: "#171823",
	card: "#25273d",
	text: "#c8cbe7",
	muted: "#5b5e7e",
	border: "#393a4b",
	placeholder: "#767992",
	icon: "#5b5e7e",
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
	},
	header: {
		height: 200,
		width: "100%",
		resizeMode: "cover",
	},
	headerContent: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		paddingHorizontal: 24,
		paddingTop: 40,
	},
	title: {
		fontSize: 32,
		fontFamily: "JosefinSans_700Bold",
		color: "#fff",
		letterSpacing: 12,
	},
	content: {
		flex: 1,
		paddingHorizontal: 24,
		marginTop: -40,
	},
	inputContainer: {
		flexDirection: "row",
		alignItems: "center",
		padding: 16,
		borderRadius: 5,
		marginBottom: 16,
		shadowColor: "#000",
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
		justifyContent: "center",
		alignItems: "center",
	},
	circleChecked: {
		borderWidth: 0,
		backgroundImage: "linear-gradient(135deg, #55ddff 0%, #c058f3 100%)",
		backgroundColor: "#5e97f6",
	},
	input: {
		flex: 1,
		fontSize: 16,
		fontFamily: "JosefinSans_400Regular",
		outlineWidth: 0,
	},
	todoList: {
		borderRadius: 5,
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.1,
		shadowRadius: 20,
		elevation: 3,
	},
	todoItem: {
		flexDirection: "row",
		alignItems: "center",
		padding: 16,
		borderBottomWidth: 1,
	},
	todoText: {
		flex: 1,
		fontSize: 16,
		fontFamily: "JosefinSans_400Regular",
	},
	todoCompleted: {
		textDecorationLine: "line-through",
		opacity: 0.5,
	},
	footer: {
		flexDirection: "row",
		justifyContent: "space-between",
		padding: 16,
	},
	footerText: {
		fontSize: 13,
		fontFamily: "JosefinSans_400Regular",
	},
	filters: {
		flexDirection: "row",
		justifyContent: "center",
		gap: 16,
		padding: 16,
		borderRadius: 5,
		marginTop: 16,
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.1,
		shadowRadius: 20,
		elevation: 3,
	},
	filterText: {
		fontSize: 14,
		fontFamily: "JosefinSans_700Bold",
	},
	hint: {
		textAlign: "center",
		marginTop: 40,
		fontSize: 13,
		fontFamily: "JosefinSans_400Regular",
	},
});
