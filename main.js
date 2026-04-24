const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.render("form1");
});

app.post("/form2", (req, res) => {
    res.render("form2", {
        name: req.body.name,
        age: req.body.age
    });
});

app.post("/result", (req, res) => {

    const data = {
        name: req.body.name,
        age: req.body.age,
        total: req.body.total,
        obtained: req.body.obtained,
        percentage: req.body.percentage
    };

    res.render("result", { data });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});