const PRIORITIES = ['low', 'medium', 'high'];


function validateTask(partial = false) {
  return (req, res, next) => {
    const { title, description, priority, completed } = req.body;

    // Cant update with no title
    if (!partial || title !== undefined) {
      if (typeof title !== 'string' || !title.trim()) {
        return res.status(400).json({ error: 'Title is mandatory' });
      }
    }

    if (description !== undefined && typeof description !== 'string') {
      return res.status(400).json({ error: 'Description must be a string' });
    }

    if (priority !== undefined && !PRIORITIES.includes(priority)) {
      return res.status(400).json({ error: 'You must choose priority' });
    }

    if (completed !== undefined && typeof completed !== 'boolean') {
      return res.status(400).json({ error: 'You must choose completion status' });
    }

    next();
  };
}

module.exports = validateTask;
