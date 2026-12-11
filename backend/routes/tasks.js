const express = require('express');
const validateTask = require('../middleware/validateTask');

const router = express.Router();

let tasks = [
  {
    id: 1,
    title: 'Give Omer a job offer',
    description: 'Should do it fast before he takes another offer',
    completed: false,
    createdAt: new Date(),
    priority: 'high',
    dueDate: '2026-12-13',
  },
  {
    id: 2,
    title: 'Cancel other candidates interviews',
    description: 'pointless to interview them if we already have Omer',
    completed: false,
    createdAt: new Date(),
    priority: 'high',
    dueDate: '2026-12-15',
  },
];
let nextId = 3;

function findTask(req, res) {
  const id = Number(req.params.id);
  const task = tasks.find(t => t.id === id);
  if (!task) {
    res.status(404).json({ error: `Task ${req.params.id} not found` });
  }
  return task;
}

router.get('/', (req, res) => {
  res.json(tasks);
});

router.post('/', validateTask(), (req, res) => {
  const { title, description = '', priority = 'medium', dueDate = null } = req.body;

  const task = {
    id: nextId++,
    title: title.trim(),
    description: description.trim(),
    completed: false,
    createdAt: new Date(),
    priority,
    dueDate,
  };

  tasks.push(task);
  res.status(201).json(task);
});

router.put('/:id', validateTask(true), (req, res) => {
  const task = findTask(req, res);
  if (!task) return;

  const { title, description, priority, completed, dueDate } = req.body;
  if (title !== undefined) task.title = title.trim();
  if (description !== undefined) task.description = description.trim();
  if (priority !== undefined) task.priority = priority;
  if (completed !== undefined) task.completed = completed;
  if (dueDate !== undefined) task.dueDate = dueDate;

  res.json(task);
});

router.delete('/:id', (req, res) => {
  const task = findTask(req, res);
  if (!task) return;

  tasks = tasks.filter(t => t.id !== task.id);
  res.status(204).end();
});

router.patch('/:id/toggle', (req, res) => {
  const task = findTask(req, res);
  if (!task) return;

  task.completed = !task.completed;
  res.json(task);
});

module.exports = router;
