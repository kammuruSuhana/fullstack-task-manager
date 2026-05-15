const express = require('express');

const router = express.Router();

let tasks = [];

router.get('/', async (req, res) => {
  res.json(tasks);
});

router.post('/', async (req, res) => {

  const newTask = {
    id: Date.now(),
    title: req.body.title,
    description: req.body.description,
    status: 'Pending'
  };

  tasks.push(newTask);

  res.json(newTask);
});

router.put('/:id', async (req, res) => {

  tasks = tasks.map(task => {
    if (task.id == req.params.id) {
      return {
        ...task,
        ...req.body
      };
    }

    return task;
  });

  res.json({ message: 'Task updated' });
});

router.delete('/:id', async (req, res) => {

  tasks = tasks.filter(task => task.id != req.params.id);

  res.json({ message: 'Task deleted' });
});

module.exports = router;