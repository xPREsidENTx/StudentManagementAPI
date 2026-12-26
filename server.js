const express = require('express');
const app = express();
app.use(express.json());
app.use((req, res, next) => {
  console.log(req.method, req.url, new Date().toISOString());
  next();
});
let students = [{ id: 1, name: 'Aman', course: 'CSE', age: 20 }];
let nextId = 2;
function validate(req, res, next) {
  const { name, course, age } = req.body || {};
  if (typeof name !== 'string' || !name.trim() ||
      typeof course !== 'string' || !course.trim() ||
      !Number.isInteger(age) || age <= 0)
    return res.status(400).json({ error: 'name, course and a positive integer age are required' });
  next();
}
const find = id => students.find(s => s.id === Number(id));
app.get('/students', (req, res) => res.json(students));
app.get('/students/:id', (req, res) => {
 const s = find(req.params.id);
 s ? res.json(s) : res.status(404).json({ error: 'Student not found' });
});
app.post('/students', validate, (req, res) => {
 const { name, course, age } = req.body;
 const s = { id: nextId++, name, course, age };
 students.push(s);
 res.status(201).json(s);
});
app.put('/students/:id', validate, (req, res) => {
 const s = find(req.params.id);
 if (!s) return res.status(404).json({ error: 'Student not found' });
 const { name, course, age } = req.body;
 Object.assign(s, { name, course, age });
 res.json(s);
});
app.delete('/students/:id', (req, res) => {
 if (!find(req.params.id)) return res.status(404).json({ error: 'Student not found' });
 students = students.filter(s => s.id !== Number(req.params.id));
 res.status(204).end();
});
app.listen(3000, () => console.log('Server running on port 3000'));
