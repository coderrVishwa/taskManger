const router = require('express').Router();
const Task = require('../models/Task');
const auth = require('../middleware/authMiddleware');

router.use(auth);

router.post('/', async (req, res) => {
  const task = await Task.create(req.body);
  res.json(task);
});

router.get('/project/:projectId', async (req, res) => {
  const tasks = await Task.find({ project: req.params.projectId });
  res.json(tasks);
});

router.put('/:id', async (req, res) => {
  const updated = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

router.delete('/:id', async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
