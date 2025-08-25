import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { deleteTodo, editTodo } from '../features/todo/todoSlice';
import { List, Button, Input, Typography, } from 'antd';
import { fetchTodo } from '../features/todo/todoThunk';

const { Text } = Typography;

const TodoList: React.FC = () => {
    const todos = useAppSelector(state => state.todos.allTodos);
    const dispatch = useAppDispatch();

    const [editId, setEditId] = useState<string | null>(null);
    const [editText, setEditText] = useState<string>('');

    const fetchdata = () => {
        dispatch(fetchTodo())
    }

    const handleDelete = (id: string) => {
        dispatch(deleteTodo({ id }));
    };

    const handleEdit = (id: string, currentText: string) => {
        setEditId(id);
        setEditText(currentText);
    };

    const handleSave = (id: string) => {
        if (editText.trim().length > 1) {
            dispatch(editTodo({ id, todo: editText }));
            setEditId(null);
            setEditText('');
        }
    };

    return (
        <div style={{ marginTop: 30 }}>
            <Typography.Title level={3}>Todo List</Typography.Title>
            <button onClick={() => fetchdata()}>Fetch Todos</button>
            {todos.length === 0 ? (
                <Text type="secondary">No todos found</Text>
            ) : (
                <List
                    bordered
                    dataSource={todos}
                    renderItem={todo => (
                        <List.Item
                            actions={
                                editId === todo.id ? [
                                    <Button type="link" onClick={() => handleSave(todo.id)}>Save</Button>,
                                    <Button type="link" danger onClick={() => setEditId(null)}>Cancel</Button>
                                ] : [
                                    <Button type="link" onClick={() => handleEdit(todo.id, todo.todo)}>Edit</Button>,
                                    <Button type="link" danger onClick={() => handleDelete(todo.id)}>Delete</Button>
                                ]
                            }
                        >
                            {editId === todo.id ? (
                                <Input
                                    value={editText}
                                    onChange={(e) => setEditText(e.target.value)}
                                    style={{ maxWidth: '300px' }}
                                />
                            ) : (
                                <Text>{todo.todo}</Text>
                            )}
                        </List.Item>
                    )}
                />
            )}
        </div>
    );
};

export default TodoList;
