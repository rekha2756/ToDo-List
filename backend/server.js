const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Ashokacollege@123', 
    database: 'todo'
});

db.connect((err) => {
    if (err) {
        console.log("Database connection failed", err);
    } else {
        console.log("Connected to MySQL");
    }
});
app.get('/get-items', (req, res) => {
    const sql = "SELECT * FROM todo_items";

    db.query(sql, (err, results) => {
        if (err) {
            console.log(err);
            return res.status(500).send("Database error");
        }
        res.json(results);
    });
});
app.post('/add-item', (req, res) => {
    const { text } = req.body;

    const sql = "INSERT INTO todo_items (item_description) VALUES (?)";

    db.query(sql, [text], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).send("Database error");
        }
        res.send("Added successfully");
    });
});
app.put('/edit-item', (req, res) => {
    const { id, item_description } = req.body;

    const sql = "UPDATE todo_items SET item_description = ? WHERE id = ?";

    db.query(sql, [item_description, id], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).send("Database error");
        }
        res.send("Updated successfully");
    });
});
app.delete('/delete-item', (req, res) => {
    const { id } = req.body;

    const sql = "DELETE FROM todo_items WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).send("Database error");
        }
        res.send("Deleted successfully");
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});