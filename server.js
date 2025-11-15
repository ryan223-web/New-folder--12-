const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory user store (for demo only)
const users = []; // { email, name, passwordHash }





















































































}); console.log(`Server running on http://localhost:${PORT}`); app.listen(PORT, () => { }); res.sendFile(path.join(__dirname, 'public', 'index.html')); app.get('*', (req, res) => {// Fallback to index.html for single page app});  res.json({ attractions });  ];    }      image: 'https://upload.wikimedia.org/wikipedia/commons/7/77/Hampi_Monuments.jpg'      description: 'Ancient ruins and UNESCO World Heritage site.',      location: 'Karnataka',      name: 'Hampi',      id: 4,    {    },      image: 'https://upload.wikimedia.org/wikipedia/commons/2/27/Houseboat_in_Kerala.jpg'      description: 'Network of lagoons, lakes and canals with houseboat stays.',      location: 'Kerala',      name: 'Kerala Backwaters',      id: 3,    {    },      image: 'https://upload.wikimedia.org/wikipedia/commons/5/5d/City_Palace%2C_Jaipur.jpg'      description: 'A landmark palace complex in the heart of Jaipur.',      location: 'Jaipur, Rajasthan',      name: 'Jaipur City Palace',      id: 2,    {    },      image: 'https://upload.wikimedia.org/wikipedia/commons/d/da/Taj-Mahal.jpg'      description: '17th-century white marble mausoleum built by Mughal emperor Shah Jahan.',      location: 'Agra, Uttar Pradesh',      name: 'Taj Mahal',      id: 1,    {  const attractions = [  // Sample attractions data (public images)app.get('/api/attractions', authMiddleware, (req, res) => {});  res.json({ token, user: { name: user.name, email: user.email } });  const token = generateToken(user);  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });  const ok = bcrypt.compareSync(password, user.passwordHash);  if (!user) return res.status(401).json({ error: 'Invalid credentials' });  const user = users.find(u => u.email === email.toLowerCase());  if (!email || !password) return res.status(400).json({ error: 'email and password required' });  const { email, password } = req.body;app.post('/api/signin', (req, res) => {});  res.json({ token, user: { name: user.name, email: user.email } });  const token = generateToken(user);  users.push(user);  const user = { name, email: email.toLowerCase(), passwordHash };  const passwordHash = bcrypt.hashSync(password, 8);  if (existing) return res.status(409).json({ error: 'User already exists' });  const existing = users.find(u => u.email === email.toLowerCase());  if (!email || !password || !name) return res.status(400).json({ error: 'name, email and password required' });  const { name, email, password } = req.body;app.post('/api/signup', (req, res) => {}  }    return res.status(401).json({ error: 'Invalid or expired token' });  } catch (err) {    next();    req.user = payload;    const payload = jwt.verify(token, JWT_SECRET);  try {  const token = parts[1];  if (parts.length !== 2 || parts[0] !== 'Bearer') return res.status(401).json({ error: 'Invalid Authorization format' });  const parts = auth.split(' ');  if (!auth) return res.status(401).json({ error: 'Missing Authorization header' });  const auth = req.headers['authorization'];
nfunction authMiddleware(req, res, next) { } return jwt.sign({ email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '2h' });nfunction generateToken(user) {