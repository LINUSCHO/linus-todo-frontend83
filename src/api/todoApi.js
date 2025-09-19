const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/todos';

// API 호출 헬퍼 함수
const apiCall = async (url, options = {}) => {
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...options.headers,
      },
      mode: 'cors',
      credentials: 'omit',
      ...options,
    });

    if (!response.ok) {
      if (response.status === 403) {
        throw new Error('접근이 거부되었습니다. CORS 정책을 확인해주세요.');
      }
      if (response.status === 404) {
        throw new Error('API 엔드포인트를 찾을 수 없습니다.');
      }
      if (response.status >= 500) {
        throw new Error('서버 오류가 발생했습니다.');
      }
    }

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'API 호출에 실패했습니다.');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// 모든 할일 조회
export const getAllTodos = async (params = {}) => {
  const queryParams = new URLSearchParams();
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      queryParams.append(key, value);
    }
  });

  const url = queryParams.toString() 
    ? `${API_BASE_URL}?${queryParams.toString()}`
    : API_BASE_URL;

  return apiCall(url);
};

// 특정 할일 조회
export const getTodoById = async (id) => {
  return apiCall(`${API_BASE_URL}/${id}`);
};

// 새 할일 생성
export const createTodo = async (todoData) => {
  return apiCall(API_BASE_URL, {
    method: 'POST',
    body: JSON.stringify(todoData),
  });
};

// 빠른 할일 생성
export const createQuickTodo = async (title) => {
  return apiCall(`${API_BASE_URL}/quick`, {
    method: 'POST',
    body: JSON.stringify({ title }),
  });
};

// 할일 수정
export const updateTodo = async (id, updateData) => {
  return apiCall(`${API_BASE_URL}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updateData),
  });
};

// 할일 삭제
export const deleteTodo = async (id) => {
  return apiCall(`${API_BASE_URL}/${id}`, {
    method: 'DELETE',
  });
};

// 완료 상태 토글
export const toggleTodo = async (id) => {
  return apiCall(`${API_BASE_URL}/${id}/toggle`, {
    method: 'PATCH',
  });
};

// 할일 통계 조회
export const getTodoStatistics = async () => {
  return apiCall(`${API_BASE_URL}/statistics`);
};

// 오늘의 할일 조회
export const getTodayTodos = async (params = {}) => {
  const queryParams = new URLSearchParams();
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      queryParams.append(key, value);
    }
  });

  const url = queryParams.toString() 
    ? `${API_BASE_URL}/today?${queryParams.toString()}`
    : `${API_BASE_URL}/today`;

  return apiCall(url);
};

// 검색
export const searchTodos = async (query, type = 'all', limit = 20) => {
  const params = new URLSearchParams({
    q: query,
    type,
    limit: limit.toString(),
  });

  return apiCall(`${API_BASE_URL}/search?${params.toString()}`);
};
