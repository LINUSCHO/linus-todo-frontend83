import React from 'react';
import TodoItem from './TodoItem';

const TodoList = ({ todos, onToggle, onDelete, onEdit, loading }) => {
  if (loading) {
    return (
      <div className="todo-list loading">
        <div className="loading-spinner">로딩 중...</div>
      </div>
    );
  }

  if (!todos || todos.length === 0) {
    return (
      <div className="todo-list empty">
        <div className="empty-message">
          <p>할일이 없습니다.</p>
          <p>새로운 할일을 추가해보세요!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo._id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
};

export default TodoList;
