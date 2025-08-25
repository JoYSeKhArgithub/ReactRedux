import React, { useState } from 'react'
import type { FormEvent } from 'react';
import { useAppDispatch } from '../app/hooks';
import { addTodo } from '../features/todo/todoSlice';
import { Input, Button, Form } from 'antd';

const AddTodo: React.FC = () => {
    const dispatch = useAppDispatch();
    const [input, setInput] = useState('');

    const submit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (input.trim().length > 1) {
            dispatch(addTodo({
                id: Date.now().toString(),
                todo: input,
            }));
            setInput('');
        }
    };

    return (
        <Form layout="inline" onSubmitCapture={submit}>
            <Form.Item>
                <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Add new todo"
                />
            </Form.Item>
            <Form.Item>
                <Button type="primary" htmlType="submit">Add</Button>
            </Form.Item>
        </Form>
    );
};

export default AddTodo;
