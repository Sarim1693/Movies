const express = require('express');
require('dotenv').config();
const autheticateUser=require('./auth');
const app = express();
app.use(express.json());
const userRoutes=require('./routes/userRoutes');
app.use('/user',userRoutes);
const moviesRoutes=require('./routes/movies');
app.use('/movies',autheticateUser, moviesRoutes);
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
