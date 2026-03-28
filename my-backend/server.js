const express= require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
const db = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"sam123",
    database:"register"
});

app.post('/register', (req,res)=>{
console.log("BODY:", req.body);
    const sql='INSERT INTO person (`username`,`email`,`password`) VALUES (?,?,?)';
    const values =[
    req.body.username,
    req.body.email,
    req.body.password
    ];

    db.connect((err) => {
       if (err) {
        console.log("MySQL error:", err);
       } else {
        console.log("MySQL connected");
    }
});
    db.query(sql,values,(err,data)=>{
        if(err){
            console.error(err);
            return res.json({error:"Error"});
        }
        return res.json(data);
    });
});



app.post('/log', (req,res)=>{
    console.log("BODY:", req.body);
    const sql='SELECT*FROM person WHERE username=? AND email=? AND password= ?'
    const values =[
    req.body.email,
    req.body.password
    ];

    db.connect((err) => {
       if (err) {
        console.log("MySQL error:", err);
       } else {
        console.log("MySQL connected");
    }
});
    db.query(sql,values,(err,data)=>{
        if(err){
            console.error(err);
            return res.json({error:"Error"});
        }
        // res.json({
        //     success: false,
        //     message: "Invalid email or password"
        // }); 
        // res.json({
        //  success: true
        // });

        return res.json(data);
        

    });
});

const port =2000
app.listen(port, () => {
  console.log("Server running on port " + port);
});

