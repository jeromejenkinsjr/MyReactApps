import { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import ListGroup from "react-bootstrap/ListGroup";
import TodoItem from "./TodoItem";
import "../assets/app.css";

const TodoList = () => {
	let savedList = localStorage.getItem("todos");
	let initialList = savedList
		? JSON.parse(savedList)
		: [
				{ id: 1, text: "Clean the house", done: false },
				{ id: 2, text: "Buy milk", done: false },
				{ id: 3, text: "Create todo app using React", done: false },
		];

	const [list, setList] = useState(initialList);

	const [textInput, setTextInput] = useState("");

	const handleTextInput = (e) => {
		setTextInput(e.target.value);
	};

	useEffect(() => {
		localStorage.setItem("todos", JSON.stringify(list));
	}, [list]);

	const addTodoItem = () => {
		let newTodo = {
			id: list[list.length - 1].id + 1,
			text: textInput,
			done: false,
		};

		setList((prevList) => [...prevList, newTodo]);
		setTextInput("");
	};

	const handleDelete = (id) => {
		setList((prev) => prev.filter((item) => item.id !== id));
	};

	const markAsDone = (id) => {
		const newList = list.map((item) => {
			if (item.id === id) {
				return { ...item, done: true };
			}

			return item;
		});

		setList(newList);
	};

	let todoItems = list.map((item) => (
		<TodoItem
			key={item.id}
			todo={item}
			markAsDone={markAsDone}
			onDelete={handleDelete}
		/>
	));

	return (
		<Card>
			<Card.Header>TodoList</Card.Header>
			<ListGroup variant="flush">{todoItems}</ListGroup>
			<Card.Footer>
				<input type="text" onChange={handleTextInput} value={textInput} />
				<Button variant="primary" className="float-end" onClick={addTodoItem}>
					Add
				</Button>
			</Card.Footer>
		</Card>
	);
};

export default TodoList;
