import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import bodyParser from "body-parser";
import cors from "cors";
import db from './controllers/controllers.js';

const app = express();
const PORT = 5000;
const JWT_SECRET = "your_jwt_secret"; 

app.use(bodyParser.json())
app.use(
  bodyParser.urlencoded({
    extended: true,
  })
)
const hash = '$2b$10$XOHI0.vg73ve9Oy73lqU5.W//tVQuqMIAKJn3n25ZA2DUF.YGm6vq';

async function probarPassword(candidata) {
  const match = await bcrypt.compare(candidata, hash);
  if (match) {
    console.log('¡Coincide! la contraseña candidata ES la correcta.');
  } else {
    console.log('No coincide.');
  }
}
app.get('/', (request, response) => {
  response.json({ info: 'Node.js, Express, and Postgres API' })
})
app.get('/users', db.getUsers)
app.get('/users/:id', db.getUserById)
app.post('/users', db.createUser)
app.put('/users/:id', db.updateUser)
app.delete('/users/:id', db.deleteUser)
app.get('/displayhome', db.displayhome)
app.post('/loginJerry', db.loginJerry);


// Middleware: Verify Token
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "Unauthorized" });

  const token = authHeader.split(" ")[1];
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: "Invalid token" });
    req.user = user;
    next();
  });
};

app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
