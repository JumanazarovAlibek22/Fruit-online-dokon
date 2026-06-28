const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const DB_FILE = path.join(__dirname, 'database.json');

app.use(cors());
app.use(express.json());

// Helper function to read database
function readDB() {
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading database, resetting:', err);
    const initialData = { fruits: [], orders: [], priceMultiplier: 1.0 };
    fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2), 'utf8');
    return initialData;
  }
}

// Helper function to write database
function writeDB(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error('Error writing database:', err);
    return false;
  }
}

// GET all fruits (with dynamic pricing applied)
app.get('/api/fruits', (req, res) => {
  const db = readDB();
  const { category, search } = req.query;
  const multiplier = db.priceMultiplier || 1.0;

  let results = db.fruits.map(f => ({
    ...f,
    price: Math.round(f.price * multiplier)
  }));

  if (category && category !== 'Hammasi') {
    results = results.filter(f => f.category.toLowerCase() === category.toLowerCase());
  }

  if (search) {
    const query = search.toLowerCase();
    results = results.filter(f => 
      f.name.toLowerCase().includes(query) || 
      f.description.toLowerCase().includes(query)
    );
  }

  res.json(results);
});

// GET single fruit
app.get('/api/fruits/:id', (req, res) => {
  const db = readDB();
  const multiplier = db.priceMultiplier || 1.0;
  const fruit = db.fruits.find(f => f.id === parseInt(req.params.id));
  if (!fruit) {
    return res.status(404).json({ error: 'Mahsulot topilmadi' });
  }
  res.json({ ...fruit, price: Math.round(fruit.price * multiplier) });
});

// POST create fruit (Admin)
app.post('/api/fruits', (req, res) => {
  const db = readDB();
  const { name, category, price, unit, stock, rating, description, benefits, vitamins, origin, color, image } = req.body;

  if (!name || !category || !price || !unit || stock === undefined) {
    return res.status(400).json({ error: 'Majburiy maydonlar to\'ldirilmagan' });
  }

  const newFruit = {
    id: db.fruits.length > 0 ? Math.max(...db.fruits.map(f => f.id)) + 1 : 1,
    name,
    category,
    price: Number(price),
    unit,
    stock: Number(stock),
    rating: Number(rating || 5),
    description: description || '',
    benefits: benefits || '',
    vitamins: Array.isArray(vitamins) ? vitamins : (vitamins ? vitamins.split(',').map(v => v.trim()) : []),
    origin: origin || 'O\'zbekiston',
    color: color || '#22c55e',
    image: image || ''
  };

  db.fruits.push(newFruit);
  writeDB(db);
  res.status(201).json(newFruit);
});

// PUT update fruit (Admin)
app.put('/api/fruits/:id', (req, res) => {
  const db = readDB();
  const id = parseInt(req.params.id);
  const fruitIndex = db.fruits.findIndex(f => f.id === id);

  if (fruitIndex === -1) {
    return res.status(404).json({ error: 'Mahsulot topilmadi' });
  }

  const updatedFruit = {
    ...db.fruits[fruitIndex],
    ...req.body,
    id // preserve original ID
  };

  // Typecasting
  updatedFruit.price = Number(updatedFruit.price);
  updatedFruit.stock = Number(updatedFruit.stock);
  updatedFruit.rating = Number(updatedFruit.rating);
  if (typeof updatedFruit.vitamins === 'string') {
    updatedFruit.vitamins = updatedFruit.vitamins.split(',').map(v => v.trim());
  }

  db.fruits[fruitIndex] = updatedFruit;
  writeDB(db);
  res.json(updatedFruit);
});

// DELETE fruit (Admin)
app.delete('/api/fruits/:id', (req, res) => {
  const db = readDB();
  const id = parseInt(req.params.id);
  const fruitIndex = db.fruits.findIndex(f => f.id === id);

  if (fruitIndex === -1) {
    return res.status(404).json({ error: 'Mahsulot topilmadi' });
  }

  const deletedFruit = db.fruits.splice(fruitIndex, 1)[0];
  writeDB(db);
  res.json({ message: 'Mahsulot o\'chirildi', fruit: deletedFruit });
});

// POST submit order
app.post('/api/orders', (req, res) => {
  const db = readDB();
  const { customerName, phone, address, paymentMethod, items, totalAmount } = req.body;

  if (!customerName || !phone || !address || !items || items.length === 0) {
    return res.status(400).json({ error: 'Buyurtma tafsilotlari yetarli emas' });
  }

  // Deduct stock and verify availability
  for (const item of items) {
    const fruit = db.fruits.find(f => f.id === item.id);
    if (!fruit) {
      return res.status(400).json({ error: `${item.name} topilmadi` });
    }
    if (fruit.stock < item.quantity) {
      return res.status(400).json({ error: `Kechirasiz, omborda yetarlicha ${fruit.name} qolmagan (Hozirgi zaxira: ${fruit.stock} ${fruit.unit})` });
    }
  }

  // Deduct stock for real
  for (const item of items) {
    const fruit = db.fruits.find(f => f.id === item.id);
    fruit.stock -= item.quantity;
  }

  const newOrder = {
    id: db.orders.length > 0 ? Math.max(...db.orders.map(o => o.id)) + 1 : 1001,
    customerName,
    phone,
    address,
    paymentMethod,
    items,
    totalAmount,
    status: 'Yangi',
    date: new Date().toISOString()
  };

  db.orders.push(newOrder);
  writeDB(db);
  res.status(201).json(newOrder);
});

// GET all orders (Admin)
app.get('/api/orders', (req, res) => {
  const db = readDB();
  res.json(db.orders.reverse()); // latest first
});

// Update order status (Admin)
app.patch('/api/orders/:id', (req, res) => {
  const db = readDB();
  const id = parseInt(req.params.id);
  const order = db.orders.find(o => o.id === id);

  if (!order) {
    return res.status(404).json({ error: 'Buyurtma topilmadi' });
  }

  if (req.body.status) {
    order.status = req.body.status;
  }

  writeDB(db);
  res.json(order);
});

// Categories list (updated with all food categories)
app.get('/api/categories', (req, res) => {
  res.json(['Hammasi', 'Mevalar', 'Sabzavotlar', 'Go\'sht va Baliq', 'Sut Mahsulotlari', 'Non va Qandolat', 'Ichimliklar', 'Baqqollik']);
});

// GET/SET price multiplier (Admin - dynamic pricing)
app.get('/api/price-multiplier', (req, res) => {
  const db = readDB();
  res.json({ multiplier: db.priceMultiplier || 1.0 });
});

app.put('/api/price-multiplier', (req, res) => {
  const db = readDB();
  const { multiplier } = req.body;
  if (multiplier === undefined || multiplier < 0.5 || multiplier > 3.0) {
    return res.status(400).json({ error: 'Narx koeffitsiyenti 0.5 dan 3.0 gacha bo\'lishi kerak' });
  }
  db.priceMultiplier = Number(multiplier);
  writeDB(db);
  res.json({ message: 'Narxlar muvaffaqiyatli yangilandi', multiplier: db.priceMultiplier });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
