const express=require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcrypt");
const path = require("path");
const app = express();
app.use(cors());
app.use(express.json());

const db=mysql.createConnection({
  host:"localhost",
  user: "root",
  password: "Sanju@09",
  database: "userdetails"
});

 app.use(express.static(path.join(__dirname, "../frontend")));

// ⭐ THIS LINE IS THE KEY

app.post("/login", async(req, res) => {
  const email = req.body.email.trim().toLowerCase();
  const password = req.body.password.trim();
  console.log("BODY:", req.body);

  const sql = "select * from users where email= ?";

  db.query(sql, [email], async(err, result) => {
    if (err) {
      return res.status(400).json({ message: "db error" });
    }

    if(result.length===0){
      return res.status(401).json({message:"invalid credentials"});
    }
    const user=result[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch){
      return res.status(401).json({message:"invalid credentials"});
    }
   
    res.redirect("/order.html");

  });
});

app.post("/register", async (req, res) => {
  const { email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = "INSERT INTO users (email, password) VALUES (?, ?)";

  db.query(sql, [email, hashedPassword], (err, result) => {
    if (err) {
      return res.status(400).json({ message: "User already exists" });
    }
    res.json({ message: "Register successfull" });
  });
});




app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});