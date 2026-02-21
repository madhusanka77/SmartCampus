const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');


dotenv.config(); 

const connectDB = require('./config/db');

// --- Routes ---
const resourceRoutes = require('./routes/resources'); 
const userRoutes = require('./routes/users'); 
const bookingRoutes = require('./routes/bookings'); 
const academicRoutes = require('./routes/academicResources');

const app = express();


connectDB();

app.use(cors());


app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));


app.use('/api/resources', resourceRoutes);
app.use('/api/users', userRoutes);
app.use('/api/bookings', bookingRoutes); 
app.use('/api/academic', academicRoutes);

app.get('/', (req, res) => {
  res.send('API is working perfectly!');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});