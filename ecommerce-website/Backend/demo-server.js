const express = require('express');
const cors = require('cors');
const app = express();
const port = 4000;

app.use(express.json());
app.use(cors());

// Mock data
let mockUsers = [
  { _id: '1', name: 'John Doe', email: 'john@example.com', date: new Date() },
  { _id: '2', name: 'Jane Smith', email: 'jane@example.com', date: new Date() },
  { _id: '3', name: 'Bob Johnson', email: 'bob@example.com', date: new Date() }
];

let mockOrders = [
  {
    _id: 'order1',
    userId: '1',
    items: [
      { name: 'T-Shirt', quantity: 2, price: 500 },
      { name: 'Jeans', quantity: 1, price: 1200 }
    ],
    amount: 2200,
    address: {
      firstName: 'John',
      lastName: 'Doe',
      street: '123 Main St',
      city: 'Mumbai',
      state: 'Maharashtra',
      zipcode: '400001',
      phone: '9876543210'
    },
    status: 'Order Placed',
    date: new Date(),
    payment: true
  },
  {
    _id: 'order2',
    userId: '2',
    items: [
      { name: 'Watch', quantity: 1, price: 3000 }
    ],
    amount: 3000,
    address: {
      firstName: 'Jane',
      lastName: 'Smith',
      street: '456 Oak Ave',
      city: 'Delhi',
      state: 'Delhi',
      zipcode: '110001',
      phone: '9876543211'
    },
    status: 'Processing',
    date: new Date(),
    payment: false
  },
  {
    _id: 'order3',
    userId: '3',
    items: [
      { name: 'Mobile Phone', quantity: 1, price: 15000 },
      { name: 'Headphones', quantity: 1, price: 2000 }
    ],
    amount: 17000,
    address: {
      firstName: 'Bob',
      lastName: 'Johnson',
      street: '789 Pine St',
      city: 'Bangalore',
      state: 'Karnataka',
      zipcode: '560001',
      phone: '9876543212'
    },
    status: 'Shipped',
    date: new Date(),
    payment: true
  }
];

let mockProducts = [
  { id: 1, name: 'T-Shirt', category: 'T-Shirt', new_price: 500, old_price: 800, available: true },
  { id: 2, name: 'Jeans', category: 'Pant', new_price: 1200, old_price: 1500, available: true },
  { id: 3, name: 'Watch', category: 'Watch', new_price: 3000, old_price: 3500, available: true }
];

// API Routes
app.get('/', (req, res) => {
  res.send('Demo Express App is Running');
});

// Admin APIs
app.get('/admin/users', (req, res) => {
  res.json({ success: true, users: mockUsers });
});

app.get('/admin/orders', (req, res) => {
  res.json({ success: true, orders: mockOrders });
});

app.post('/admin/updateorder', (req, res) => {
  const { orderId, status } = req.body;
  const order = mockOrders.find(o => o._id === orderId);
  if (order) {
    order.status = status;
    res.json({ success: true, message: 'Order Updated' });
  } else {
    res.json({ success: false, message: 'Order not found' });
  }
});

app.get('/admin/stats', (req, res) => {
  const totalUsers = mockUsers.length;
  const totalOrders = mockOrders.length;
  const totalProducts = mockProducts.length;
  const totalRevenue = mockOrders.reduce((sum, order) => sum + order.amount, 0);
  
  res.json({
    success: true,
    stats: {
      totalUsers,
      totalOrders,
      totalProducts,
      totalRevenue
    }
  });
});

// Product APIs
app.get('/allproducts', (req, res) => {
  res.send(mockProducts);
});

app.listen(port, (error) => {
  if (!error) {
    console.log('Demo Server Running on port ' + port);
  } else {
    console.log('Error: ' + error);
  }
});