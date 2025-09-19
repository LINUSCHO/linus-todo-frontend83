import React, { useState, useEffect } from 'react';
import TodoList from './components/TodoList';
import TodoForm from './components/TodoForm';
import { 
  getAllTodos, 
  createTodo, 
  updateTodo, 
  deleteTodo, 
  toggleTodo 
} from './api/todoApi';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [showAddConfirm, setShowAddConfirm] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // 할일 목록 로드
  const loadTodos = async () => {
    setLoading(true);
    try {
      const response = await getAllTodos({
        completed: filter === 'completed' ? true : filter === 'pending' ? false : undefined,
        search: searchQuery || undefined,
        sortBy: 'createdAt',
        sortOrder: 'desc'
      });
      setTodos(response.data || []);
    } catch (error) {
      console.error('할일 목록 로드 실패:', error);
      alert('할일 목록을 불러오는데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  // 컴포넌트 마운트 시 할일 목록 로드
  useEffect(() => {
    loadTodos();
  }, [filter, searchQuery]);

  // 할일 추가
  const handleAddTodo = async (todoData) => {
    try {
      const response = await createTodo(todoData);
      setTodos(prev => [response.data, ...prev]);
      setShowForm(false);
      alert('할일이 추가되었습니다.');
    } catch (error) {
      console.error('할일 추가 실패:', error);
      alert('할일 추가에 실패했습니다.');
    }
  };

  // 할일 수정
  const handleEditTodo = async (id, updateData) => {
    try {
      const response = await updateTodo(id, updateData);
      setTodos(prev => 
        prev.map(todo => 
          todo._id === id ? response.data : todo
        )
      );
      setEditingTodo(null);
      alert('할일이 수정되었습니다.');
    } catch (error) {
      console.error('할일 수정 실패:', error);
      alert('할일 수정에 실패했습니다.');
    }
  };

  // 할일 삭제
  const handleDeleteTodo = async (id) => {
    try {
      await deleteTodo(id);
      setTodos(prev => prev.filter(todo => todo._id !== id));
      alert('할일이 삭제되었습니다.');
    } catch (error) {
      console.error('할일 삭제 실패:', error);
      alert('할일 삭제에 실패했습니다.');
    }
  };

  // 완료 상태 토글
  const handleToggleTodo = async (id) => {
    try {
      const response = await toggleTodo(id);
      setTodos(prev => 
        prev.map(todo => 
          todo._id === id ? response.data : todo
        )
      );
    } catch (error) {
      console.error('할일 상태 변경 실패:', error);
      alert('할일 상태 변경에 실패했습니다.');
    }
  };

  // 필터 변경
  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };

  // 검색
  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  // 폼 열기/닫기
  const openAddForm = () => {
    setShowAddConfirm(true);
  };

  const confirmAddForm = () => {
    setEditingTodo(null);
    setShowAddConfirm(false);
    setShowForm(true);
  };

  const cancelAddForm = () => {
    setShowAddConfirm(false);
  };

  const openEditForm = (todo) => {
    setEditingTodo(todo);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingTodo(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 할일 관리</h1>
        <p>효율적으로 할일을 관리해보세요!</p>
      </header>

      <main className="app-main">
        {/* 검색 및 필터 */}
        <div className="controls">
          <div className="search-box">
            <input
              type="text"
              placeholder="할일 검색..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-buttons">
            <button 
              className={filter === 'all' ? 'active' : ''}
              onClick={() => handleFilterChange('all')}
            >
              전체
            </button>
            <button 
              className={filter === 'pending' ? 'active' : ''}
              onClick={() => handleFilterChange('pending')}
            >
              미완료
            </button>
            <button 
              className={filter === 'completed' ? 'active' : ''}
              onClick={() => handleFilterChange('completed')}
            >
              완료
            </button>
          </div>

          <button 
            className="add-todo-btn"
            onClick={openAddForm}
          >
            ➕ 새 할일 추가
          </button>
        </div>

        {/* 할일 목록 */}
        <TodoList
          todos={todos}
          onToggle={handleToggleTodo}
          onDelete={handleDeleteTodo}
          onEdit={openEditForm}
          loading={loading}
        />

        {/* 할일 통계 */}
        {todos.length > 0 && (
          <div className="todo-stats">
            <div className="stat">
              <span className="stat-label">전체:</span>
              <span className="stat-value">{todos.length}</span>
            </div>
            <div className="stat">
              <span className="stat-label">완료:</span>
              <span className="stat-value">
                {todos.filter(todo => todo.completed).length}
              </span>
            </div>
            <div className="stat">
              <span className="stat-label">미완료:</span>
              <span className="stat-value">
                {todos.filter(todo => !todo.completed).length}
              </span>
            </div>
          </div>
        )}
      </main>

      {/* 할일 추가 확인 모달 */}
      {showAddConfirm && (
        <div className="modal-overlay">
          <div className="modal-content confirm-modal">
            <div className="confirm-content">
              <h2>새 할일 추가</h2>
              <p>새로운 할일을 추가하시겠습니까?</p>
              <div className="confirm-actions">
                <button 
                  className="confirm-btn"
                  onClick={confirmAddForm}
                >
                  확인
                </button>
                <button 
                  className="cancel-btn"
                  onClick={cancelAddForm}
                >
                  취소
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 할일 추가/수정 폼 모달 */}
      {showForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <TodoForm
              onSubmit={editingTodo ? 
                (data) => handleEditTodo(editingTodo._id, data) : 
                handleAddTodo
              }
              onCancel={closeForm}
              initialData={editingTodo}
              isEditing={!!editingTodo}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
