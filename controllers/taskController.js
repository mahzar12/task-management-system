const pool = require('../config/db');

// Create Task
const createTask = async (req, res) => {
    try {
        const { title, description, priority, dueDate } = req.body;

        if (!title) {
            return res.status(400).json({ 
                success: false, 
                message: 'Task title is required' 
            });
        }

        const connection = await pool.getConnection();

        await connection.query(
            'INSERT INTO tasks (user_id, title, description, priority, due_date, status, created_at) VALUES (?, ?, ?, ?, ?, ?, NOW())',
            [req.userId, title, description || null, priority || 'medium', dueDate || null, 'pending']
        );

        await connection.release();

        res.status(201).json({ 
            success: true, 
            message: 'Task created successfully' 
        });
    } catch (error) {
        console.error('Create task error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to create task' 
        });
    }
};

// Get all tasks for user
const getTasks = async (req, res) => {
    try {
        const { status, search, page = 1, limit = 10 } = req.query;
        const offset = (page - 1) * limit;

        const connection = await pool.getConnection();

        let query = 'SELECT * FROM tasks WHERE user_id = ?';
        let params = [req.userId];

        if (status && status !== 'all') {
            query += ' AND status = ?';
            params.push(status);
        }

        if (search) {
            query += ' AND (title LIKE ? OR description LIKE ?)';
            const searchTerm = `%${search}%`;
            params.push(searchTerm, searchTerm);
        }

        query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
        params.push(parseInt(limit), offset);

        const [tasks] = await connection.query(query, params);

        // Get total count
        let countQuery = 'SELECT COUNT(*) as total FROM tasks WHERE user_id = ?';
        let countParams = [req.userId];

        if (status && status !== 'all') {
            countQuery += ' AND status = ?';
            countParams.push(status);
        }

        if (search) {
            countQuery += ' AND (title LIKE ? OR description LIKE ?)';
            const searchTerm = `%${search}%`;
            countParams.push(searchTerm, searchTerm);
        }

        const [countResult] = await connection.query(countQuery, countParams);
        const total = countResult[0].total;

        await connection.release();

        res.status(200).json({ 
            success: true, 
            tasks,
            pagination: {
                total,
                page: parseInt(page),
                limit: parseInt(limit),
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        console.error('Get tasks error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to retrieve tasks' 
        });
    }
};

// Get single task
const getTaskById = async (req, res) => {
    try {
        const { id } = req.params;
        const connection = await pool.getConnection();

        const [tasks] = await connection.query(
            'SELECT * FROM tasks WHERE id = ? AND user_id = ?',
            [id, req.userId]
        );

        await connection.release();

        if (tasks.length === 0) {
            return res.status(404).json({ 
                success: false, 
                message: 'Task not found' 
            });
        }

        res.status(200).json({ 
            success: true, 
            task: tasks[0]
        });
    } catch (error) {
        console.error('Get task error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to retrieve task' 
        });
    }
};

// Update Task
const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, priority, dueDate, status } = req.body;

        const connection = await pool.getConnection();

        // Verify ownership
        const [tasks] = await connection.query(
            'SELECT * FROM tasks WHERE id = ? AND user_id = ?',
            [id, req.userId]
        );

        if (tasks.length === 0) {
            await connection.release();
            return res.status(404).json({ 
                success: false, 
                message: 'Task not found' 
            });
        }

        await connection.query(
            'UPDATE tasks SET title = ?, description = ?, priority = ?, due_date = ?, status = ? WHERE id = ?',
            [title || tasks[0].title, description !== undefined ? description : tasks[0].description, priority || tasks[0].priority, dueDate || tasks[0].due_date, status || tasks[0].status, id]
        );

        await connection.release();

        res.status(200).json({ 
            success: true, 
            message: 'Task updated successfully' 
        });
    } catch (error) {
        console.error('Update task error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to update task' 
        });
    }
};

// Delete Task
const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        const connection = await pool.getConnection();

        // Verify ownership
        const [tasks] = await connection.query(
            'SELECT * FROM tasks WHERE id = ? AND user_id = ?',
            [id, req.userId]
        );

        if (tasks.length === 0) {
            await connection.release();
            return res.status(404).json({ 
                success: false, 
                message: 'Task not found' 
            });
        }

        await connection.query(
            'DELETE FROM tasks WHERE id = ?',
            [id]
        );

        await connection.release();

        res.status(200).json({ 
            success: true, 
            message: 'Task deleted successfully' 
        });
    } catch (error) {
        console.error('Delete task error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to delete task' 
        });
    }
};

// Toggle task completion
const toggleTaskStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const connection = await pool.getConnection();

        // Verify ownership
        const [tasks] = await connection.query(
            'SELECT * FROM tasks WHERE id = ? AND user_id = ?',
            [id, req.userId]
        );

        if (tasks.length === 0) {
            await connection.release();
            return res.status(404).json({ 
                success: false, 
                message: 'Task not found' 
            });
        }

        const newStatus = status === 'completed' ? 'completed' : 'pending';

        await connection.query(
            'UPDATE tasks SET status = ?, updated_at = NOW() WHERE id = ?',
            [newStatus, id]
        );

        await connection.release();

        res.status(200).json({ 
            success: true, 
            message: 'Task status updated',
            status: newStatus
        });
    } catch (error) {
        console.error('Toggle task status error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to update task status' 
        });
    }
};

// Get task statistics
const getStatistics = async (req, res) => {
    try {
        const connection = await pool.getConnection();

        const [stats] = await connection.query(
            'SELECT COUNT(*) as total, SUM(CASE WHEN status = "completed" THEN 1 ELSE 0 END) as completed, SUM(CASE WHEN status = "pending" THEN 1 ELSE 0 END) as pending FROM tasks WHERE user_id = ?',
            [req.userId]
        );

        await connection.release();

        const totalTasks = stats[0].total || 0;
        const completedTasks = stats[0].completed || 0;
        const pendingTasks = stats[0].pending || 0;
        const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

        res.status(200).json({ 
            success: true, 
            statistics: {
                total: totalTasks,
                completed: completedTasks,
                pending: pendingTasks,
                completionPercentage
            }
        });
    } catch (error) {
        console.error('Get statistics error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to retrieve statistics' 
        });
    }
};

module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask,
    toggleTaskStatus,
    getStatistics
};
