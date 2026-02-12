const router = require('express').Router();
const Project = require('../models/Project');
const auth = require('../middleware/authMiddleware');

router.use(auth);

router.post('/', async (req, res) => {
  const project = await Project.create({ ...req.body, owner: req.user.id });
  res.json(project);
});

router.get('/', async (req, res) => {
  const projects = await Project.find({ owner: req.user.id });
  res.json(projects);
});

router.put('/:id', async (req, res) => {
  const updated = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

router.delete('/:id', async (req, res) => {
  await Project.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
