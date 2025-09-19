import React, { useState } from 'react';

const TodoItem = ({ todo, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || '');

  const handleToggle = () => {
    onToggle(todo._id);
  };

  const handleDelete = () => {
    if (window.confirm('정말로 이 할일을 삭제하시겠습니까?')) {
      onDelete(todo._id);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    if (editTitle.trim()) {
      onEdit(todo._id, {
        title: editTitle.trim(),
        description: editDescription.trim(),
      });
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
    setIsEditing(false);
  };

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'urgent': return 'priority-urgent';
      case 'high': return 'priority-high';
      case 'medium': return 'priority-medium';
      case 'low': return 'priority-low';
      default: return 'priority-medium';
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'completed': return 'status-completed';
      case 'in_progress': return 'status-in-progress';
      case 'pending': return 'status-pending';
      case 'cancelled': return 'status-cancelled';
      default: return 'status-pending';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const isOverdue = (dueDate) => {
    if (!dueDate) return false;
    return new Date(dueDate) < new Date() && !todo.completed;
  };

  return (
    <div className={`todo-item ${getPriorityClass(todo.priority)} ${getStatusClass(todo.status)}`}>
      <div className="todo-content">
        <div className="todo-header">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={handleToggle}
            className="todo-checkbox"
          />
          
          {isEditing ? (
            <div className="todo-edit-form">
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="edit-title-input"
                placeholder="할일 제목"
                autoFocus
              />
              <textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                className="edit-description-input"
                placeholder="설명 (선택사항)"
                rows="2"
              />
              <div className="edit-actions">
                <button onClick={handleSave} className="save-btn">저장</button>
                <button onClick={handleCancel} className="cancel-btn">취소</button>
              </div>
            </div>
          ) : (
            <div className="todo-text">
              <h3 className={`todo-title ${todo.completed ? 'completed' : ''}`}>
                {todo.title}
              </h3>
              {todo.description && (
                <p className={`todo-description ${todo.completed ? 'completed' : ''}`}>
                  {todo.description}
                </p>
              )}
            </div>
          )}
        </div>

        {!isEditing && (
          <div className="todo-meta">
            <div className="todo-info">
              <span className={`priority-badge ${getPriorityClass(todo.priority)}`}>
                {todo.priority === 'urgent' ? '긴급' :
                 todo.priority === 'high' ? '높음' :
                 todo.priority === 'medium' ? '보통' : '낮음'}
              </span>
              
              <span className={`status-badge ${getStatusClass(todo.status)}`}>
                {todo.status === 'completed' ? '완료' :
                 todo.status === 'in_progress' ? '진행중' :
                 todo.status === 'pending' ? '대기' : '취소됨'}
              </span>

              {todo.category && (
                <span className="category-badge">
                  {todo.category}
                </span>
              )}

              {todo.tags && todo.tags.length > 0 && (
                <div className="tags">
                  {todo.tags.map((tag, index) => (
                    <span key={index} className="tag">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {todo.dueDate && (
              <div className={`due-date ${isOverdue(todo.dueDate) ? 'overdue' : ''}`}>
                📅 {formatDate(todo.dueDate)}
                {isOverdue(todo.dueDate) && <span className="overdue-text"> (마감됨)</span>}
              </div>
            )}

            {todo.progress !== undefined && todo.progress > 0 && (
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${todo.progress}%` }}
                ></div>
                <span className="progress-text">{todo.progress}%</span>
              </div>
            )}
          </div>
        )}

        {!isEditing && (
          <div className="todo-actions">
            <button onClick={handleEdit} className="edit-btn">
              ✏️ 수정
            </button>
            <button onClick={handleDelete} className="delete-btn">
              🗑️ 삭제
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoItem;
