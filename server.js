require('dotenv').config();
const express = require('express');
const passport = require('passport');
const session = require('express-session');
const cors = require('cors');
 
require('./config/passportConfig'); // configuración de Google OAuth
 
const app = express();
 
// Middlewares
app.use(cors());
app.use(express.json());
app.use(session({
  secret: 'supersecret',
  resave: false,
  saveUninitialized: false
}));
app.use(passport.initialize());
app.use(passport.session());
// Ruta de bienvenida
app.get('/', (req, res) => {
  res.json({ 
    message: '¡Backend funcionando correctamente!',
    status: 'OK',
    port: PORT,
    endpoints: ['/auth/google', '/auth/google/callback', '/auth/logout']
  });
});
 
// 👉 Esta es tu ruta principal
app.use('/auth', require('./routes/authRoutes'));
 
 
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});