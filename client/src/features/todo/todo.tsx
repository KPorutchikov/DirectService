import { Button } from "@/shared/components/ui/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";
import { Checkbox } from "@/shared/components/ui/checkbox";
import { Input } from "@/shared/components/ui/input";
import { useState } from "react";

type Todo = {
	id: number;
	text: string;
	completed: boolean;
};

type ValidationRule = {
	pattern: RegExp;
	message: string;
};

const validationRules: ValidationRule[] = [
	{
		pattern: /^[a-zA-Zа-яА-ЯёЁ0-9\s-]+$/,
		message: "Имя может содержать только буквы, цифры, пробелы и дефисы",
	},
	{
		pattern: /^.{2,50}$/,
		message: "Длина имени должна быть от 2 до 50 символов",
	},
	{
		pattern: /^(?!\s+$).*$/, // /\S/,
		message: "Названия из одних пробелов не допускаются",
	},
];

export function useValidation(value: string, rules: ValidationRule[]) {
	for (const rule of rules) {
		if (!rule.pattern.test(value)) {
			return { valid: false, message: rule.message };
		}
	}
	return { valid: true, message: "" };
}

export function NameInput() {
	const [name, setName] = useState("");
	const { valid, message } = useValidation(name, validationRules);

	return (
		<div>
			<Input
				type="text"
				value={name}
				onChange={(e) => setName(e.target.value)}
				style={{ color: valid ? "green" : "red" }}
			/>
			{!valid && <span style={{ color: "red" }}>{message}</span>}
		</div>
	);
}

export default function Todo() {
	const [input, setInput] = useState("");
	const { valid, message } = useValidation(input, validationRules);

	const [todos, setTodos] = useState<Todo[]>([
		{ id: 1, text: "Приготовить завтрак", completed: false },
		{ id: 2, text: "Убраться в комнате", completed: true },
		{ id: 3, text: "Сходить в магазин", completed: false },
	]);

	const addTodo = () => {
		const newTodo: Todo = {
			id: todos.length + 1,
			text: input,
			completed: false,
		};
		if (valid) {
			setTodos((prevTodos) => [...prevTodos, newTodo]);
			setInput("");
		}
	};

	const delTodo = (id: number) => {
		setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
	};

	const toggleTodo = (id: number) => {
		setTodos((prevTodos) =>
			prevTodos.map((todo) => {
				if (todo.id === id) {
					return { ...todo, completed: !todo.completed };
				}
				return todo;
			}),
		);
	};

	const openTodosCount = todos.filter((todo) => !todo.completed).length;

	return (
		<div>
			<div>
				{!valid && <span style={{ color: "red" }}>{message}</span>}
				<Input
					placeholder="Название задачи"
					type="text"
					className="flex-1"
					value={input}
					onChange={(e) => setInput(e.target.value)}
					style={{ color: valid ? "green" : "red" }}
				/>

				<div className="flex">
					<Button onClick={() => addTodo()}>Добавить задачу</Button>
					<p className="ml-auto">Количество открытых задач: {openTodosCount}</p>
				</div>
			</div>
			<div className="space-y-3">
				{[...todos].reverse().map((t) => (
					<Card key={t.id}>
						<CardHeader>
							<div className="flex items-center justify-between">
								<div className="flex items-center gap-3">
									<Checkbox
										checked={t.completed}
										onClick={() => toggleTodo(t.id)}
									/>
									<CardTitle className="text-lg">{t.text}</CardTitle>
								</div>
							</div>
						</CardHeader>
						<CardContent>
							<div className="flex">
								<p className="text-sm text-muted-foreground">Задача №{t.id}</p>
								<Button
									onClick={() => delTodo(t.id)}
									className="ml-auto bg-blue-600"
								>
									Del
								</Button>
							</div>
						</CardContent>
					</Card>
				))}
			</div>
		</div>
	);
}
