// ============================================
// Dashboard & Task Management Module
// ============================================

const API_URL = 'http://localhost:5000/api';
let currentPage = 1;
let currentFilter = 'all';
let currentEditingTaskId = null;

// Get token from localStorage
function getToken() {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'index.html';
    }
    return token;
}

// Make API request with auth
async function apiCall(endpoint, options = {}) {
    const headers = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getToken()}`,
        ...options.headers
    };

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers
    });

    const data = await response.json();

    if (!response.ok) {
        if (response.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = 'index.html';
        }
        throw new Error(data.message || 'API Error');
    }

    return data;
}

// Show Toast
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Show/Hide Spinner
function showSpinner(show = true) {
    const spinner = document.getElementById('spinner');
    if (show) {
        spinner.classList.add('show');
    } else {
        spinner.classList.remove('show');
    }
}

// ============================================
// Dark Mode
// ============================================

const themeToggle = document.getElementById('themeToggle');
const darkMode = localStorage.getItem('darkMode') === 'true';

if (darkMode) {
    document.body.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark);
    themeToggle.textContent = isDark ? '☀️' : '🌙';
});

// ============================================
// Load User Profile
// ============================================

async function loadUserProfile() {
    try {
        const data = await apiCall('/auth/profile');
        const user = data.user;

        document.getElementById('userName').textContent = user.name;
        document.getElementById('welcomeName').textContent = user.name;
        document.getElementById('profileName').textContent = user.name;
        document.getElementById('profileEmail').textContent = user.email;
        document.getElementById('profileFormName').value = user.name;
        document.getElementById('profileFormEmail').value = user.email;

        if (user.last_login) {
            const lastLogin = new Date(user.last_login).toLocaleString();
            document.getElementById('lastLoginInfo').textContent = `Last login: ${lastLogin}`;
        }
    } catch (error) {
        console.error('Failed to load profile:', error);
    }
}

// ============================================
// Load Dashboard Statistics
// ============================================

async function loadStatistics() {
    try {
        const data = await apiCall('/tasks/statistics');
        const stats = data.statistics;

        document.getElementById('totalTasks').textContent = stats.total;
        document.getElementById('completedTasks').textContent = stats.completed;
        document.getElementById('pendingTasks').textContent = stats.pending;
        document.getElementById('completionPercentage').textContent = stats.completionPercentage + '%';
    } catch (error) {
        console.error('Failed to load statistics:', error);
    }
}

// ============================================
// Load Tasks
// ============================================

async function loadTasks(page = 1, filter = 'all', search = '') {
    try {
        showSpinner(true);
        
        let endpoint = `/tasks?page=${page}&limit=10`;
        if (filter !== 'all') {
            endpoint += `&status=${filter}`;
        }
        if (search) {
            endpoint += `&search=${encodeURIComponent(search)}`;
        }

        const data = await apiCall(endpoint);
        const tasks = data.tasks;
        const pagination = data.pagination;

        renderTasks(tasks);
        renderPagination(pagination);
    } catch (error) {
        showToast(error.message, 'error');
    } finally {
        showSpinner(false);
    }
}

// Render Tasks
function renderTasks(tasks) {
    const tasksList = document.getElementById('tasksList');
    const recentList = document.getElementById('recentTasksList');

    if (tasks.length === 0) {
        tasksList.innerHTML = '<p class="empty-state">No tasks found. Create one now!</p>';
        recentList.innerHTML = '<p class="empty-state">No tasks yet. Create one to get started!</p>';
        return;
    }

    // Tasks list grid
    tasksList.innerHTML = tasks.map(task => `
        <div class="task-card" style="border-left-color: ${getPriorityColor(task.priority)}">
            <div class="task-card-header">
                <h3 class="task-card-title">${escapeHtml(task.title)}</h3>
                <span class="task-card-priority ${task.priority}">${task.priority}</span>
            </div>
            <p class="task-card-description">${escapeHtml(task.description || 'No description')}</p>
            <div class="task-card-footer">
                <span class="task-card-date">${task.due_date || 'No due date'}</span>
                <div class="task-card-actions">
                    <input type="checkbox" class="task-checkbox" ${task.status === 'completed' ? 'checked' : ''} 
                        onchange="toggleTaskStatus(${task.id}, this.checked)">
                    <button class="task-action-btn" onclick="openEditTask(${task.id})">✏️</button>
                    <button class="task-action-btn" onclick="deleteTask(${task.id})">🗑️</button>
                </div>
            </div>
        </div>
    `).join('');

    // Recent tasks list (first 3)
    recentList.innerHTML = tasks.slice(0, 3).map(task => `
        <div class="task-item">
            <div class="task-item-content">
                <div class="task-item-title">${escapeHtml(task.title)}</div>
                <div class="task-item-date">${task.due_date || 'No due date'}</div>
            </div>
            <span class="task-item-status ${task.status}">${task.status}</span>
        </div>
    `).join('');
}

// Render Pagination
function renderPagination(pagination) {
    const container = document.getElementById('paginationContainer');
    
    if (pagination.pages <= 1) {
        container.innerHTML = '';
        return;
    }

    let html = '';
    
    // Previous button
    if (pagination.page > 1) {
        html += `<button onclick="loadTasks(${pagination.page - 1}, '${currentFilter}')">← Previous</button>`;
    }

    // Page buttons
    for (let i = 1; i <= pagination.pages; i++) {
        if (i === pagination.page) {
            html += `<button class="active">${i}</button>`;
        } else {
            html += `<button onclick="loadTasks(${i}, '${currentFilter}')">${i}</button>`;
        }
    }

    // Next button
    if (pagination.page < pagination.pages) {
        html += `<button onclick="loadTasks(${pagination.page + 1}, '${currentFilter}')">Next →</button>`;
    }

    container.innerHTML = html;
}

// Get priority color
function getPriorityColor(priority) {
    const colors = {
        low: '#10b981',
        medium: '#f59e0b',
        high: '#ef4444'
    };
    return colors[priority] || '#6366f1';
}

// Escape HTML
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// ============================================
// Task Management Functions
// ============================================

const taskModal = document.getElementById('taskModal');
const taskForm = document.getElementById('taskForm');
const closeTaskModal = document.getElementById('closeTaskModal');
const cancelTaskBtn = document.getElementById('cancelTaskBtn');

// Open create task modal
function openCreateTask() {
    currentEditingTaskId = null;
    document.getElementById('taskModalTitle').textContent = 'Create Task';
    taskForm.reset();
    taskModal.classList.remove('hidden');
}

// Open edit task modal
async function openEditTask(id) {
    try {
        const data = await apiCall(`/tasks/${id}`);
        const task = data.task;

        currentEditingTaskId = id;
        document.getElementById('taskModalTitle').textContent = 'Edit Task';
        document.getElementById('taskTitle').value = task.title;
        document.getElementById('taskDescription').value = task.description || '';
        document.getElementById('taskPriority').value = task.priority;
        document.getElementById('taskDueDate').value = task.due_date || '';

        taskModal.classList.remove('hidden');
    } catch (error) {
        showToast(error.message, 'error');
    }
}

// Close modal
function closeModal() {
    taskModal.classList.add('hidden');
    taskForm.reset();
    currentEditingTaskId = null;
}

closeTaskModal.addEventListener('click', closeModal);
cancelTaskBtn.addEventListener('click', closeModal);

// Submit task form
taskForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const title = document.getElementById('taskTitle').value.trim();
    const description = document.getElementById('taskDescription').value.trim();
    const priority = document.getElementById('taskPriority').value;
    const dueDate = document.getElementById('taskDueDate').value;

    if (!title) {
        showToast('Task title is required', 'error');
        return;
    }

    try {
        showSpinner(true);

        if (currentEditingTaskId) {
            // Update task
            await apiCall(`/tasks/${currentEditingTaskId}`, {
                method: 'PUT',
                body: JSON.stringify({ title, description, priority, dueDate })
            });
            showToast('Task updated successfully', 'success');
        } else {
            // Create task
            await apiCall('/tasks', {
                method: 'POST',
                body: JSON.stringify({ title, description, priority, dueDate })
            });
            showToast('Task created successfully', 'success');
        }

        closeModal();
        loadTasks(1, currentFilter);
        loadStatistics();
    } catch (error) {
        showToast(error.message, 'error');
    } finally {
        showSpinner(false);
    }
});

// Toggle task status
async function toggleTaskStatus(id, completed) {
    try {
        const status = completed ? 'completed' : 'pending';
        await apiCall(`/tasks/${id}/toggle-status`, {
            method: 'PATCH',
            body: JSON.stringify({ status })
        });

        showToast(`Task marked as ${status}`, 'success');
        loadTasks(currentPage, currentFilter);
        loadStatistics();
    } catch (error) {
        showToast(error.message, 'error');
    }
}

// Delete task
async function deleteTask(id) {
    if (!confirm('Are you sure you want to delete this task?')) return;

    try {
        showSpinner(true);
        await apiCall(`/tasks/${id}`, { method: 'DELETE' });
        showToast('Task deleted successfully', 'success');
        loadTasks(currentPage, currentFilter);
        loadStatistics();
    } catch (error) {
        showToast(error.message, 'error');
    } finally {
        showSpinner(false);
    }
}

// ============================================
// Navigation & Page Switching
// ============================================

const navItems = document.querySelectorAll('.nav-item');

navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const page = item.dataset.page;

        navItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');

        const pages = document.querySelectorAll('.page');
        pages.forEach(p => p.classList.add('hidden'));

        const pageToShow = document.getElementById(page + 'Page');
        if (pageToShow) {
            pageToShow.classList.remove('hidden');
        }

        // Update header title
        const titles = {
            dashboard: 'Dashboard',
            tasks: 'My Tasks',
            profile: 'Profile',
            settings: 'Settings'
        };
        document.getElementById('pageTitle').textContent = titles[page];
    });
});

// ============================================
// Filter Buttons
// ============================================

const filterButtons = document.querySelectorAll('.filter-btn');

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        currentPage = 1;
        loadTasks(1, currentFilter);
    });
});

// ============================================
// Search Functionality
// ============================================

const searchInput = document.getElementById('searchInput');
let searchTimeout;

searchInput.addEventListener('input', () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        loadTasks(1, currentFilter, searchInput.value);
    }, 300);
});

// ============================================
// Quick Action Buttons
// ============================================

document.getElementById('createTaskBtn').addEventListener('click', openCreateTask);
document.getElementById('viewAllTasksBtn').addEventListener('click', () => {
    navItems[1].click();
});
document.getElementById('editProfileBtn').addEventListener('click', () => {
    navItems[2].click();
});

document.getElementById('createNewTaskBtn').addEventListener('click', openCreateTask);

// ============================================
// Profile Management
// ============================================

const profileForm = document.getElementById('profileForm');

profileForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('profileFormName').value.trim();
    const email = document.getElementById('profileFormEmail').value.trim();

    if (!name || !email) {
        showToast('All fields are required', 'error');
        return;
    }

    try {
        showSpinner(true);
        await apiCall('/auth/profile', {
            method: 'PUT',
            body: JSON.stringify({ name, email })
        });
        showToast('Profile updated successfully', 'success');
        loadUserProfile();
    } catch (error) {
        showToast(error.message, 'error');
    } finally {
        showSpinner(false);
    }
});

// ============================================
// Change Password
// ============================================

const changePasswordBtn = document.getElementById('changePasswordBtn');
const changePasswordModal = document.getElementById('changePasswordModal');
const closePasswordModal = document.getElementById('closePasswordModal');
const cancelPasswordBtn = document.getElementById('cancelPasswordBtn');
const changePasswordForm = document.getElementById('changePasswordForm');

changePasswordBtn.addEventListener('click', () => {
    changePasswordModal.classList.remove('hidden');
});

closePasswordModal.addEventListener('click', () => {
    changePasswordModal.classList.add('hidden');
    changePasswordForm.reset();
});

cancelPasswordBtn.addEventListener('click', () => {
    changePasswordModal.classList.add('hidden');
    changePasswordForm.reset();
});

changePasswordForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmNewPassword = document.getElementById('confirmNewPassword').value;

    if (!currentPassword || !newPassword || !confirmNewPassword) {
        showToast('All fields are required', 'error');
        return;
    }

    if (newPassword !== confirmNewPassword) {
        showToast('New passwords do not match', 'error');
        return;
    }

    if (newPassword.length < 6) {
        showToast('Password must be at least 6 characters', 'error');
        return;
    }

    try {
        showSpinner(true);
        await apiCall('/auth/change-password', {
            method: 'PUT',
            body: JSON.stringify({ currentPassword, newPassword, confirmPassword: confirmNewPassword })
        });
        showToast('Password changed successfully', 'success');
        changePasswordModal.classList.add('hidden');
        changePasswordForm.reset();
    } catch (error) {
        showToast(error.message, 'error');
    } finally {
        showSpinner(false);
    }
});

// ============================================
// Logout
// ============================================

document.getElementById('logoutBtn').addEventListener('click', () => {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = 'index.html';
    }
});

// ============================================
// Initialize Dashboard
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    loadUserProfile();
    loadStatistics();
    loadTasks(1, currentFilter);
});

// Sidebar toggle for mobile
const sidebarToggle = document.querySelector('.sidebar-toggle');
const sidebar = document.querySelector('.sidebar');

sidebarToggle.addEventListener('click', () => {
    sidebar.classList.toggle('active');
});
