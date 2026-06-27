const express = require("express");
const mongoose = require("mongoose");
const User = require("./model/user");

const app = express();

const PORT = 8000;

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/BackendProject2")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));


// GET ALL USERS
app.get("/api/users", async (req, res) => {

    const users = await User.find({});

    return res.status(200).json(users);

});


// GET USER BY ID
app.get("/api/users/:id", async (req, res) => {

    const user = await User.findById(req.params.id);

    if (!user) {
        return res.status(404).json({
            status: "failed",
            message: "User not found",
        });
    }

    return res.status(200).json(user);

});


// CREATE USER
app.post("/api/users", async (req, res) => {

    const body = req.body;

    if (
        !body.first_name ||
        !body.email
    ) {
        return res.status(400).json({
            status: "failed",
            message: "First Name and Email are required",
        });
    }

    const existingUser = await User.findOne({
        email: body.email,
    });

    if (existingUser) {
        return res.status(409).json({
            status: "failed",
            message: "Email already exists",
        });
    }

    try {

        const result = await User.create({

            first_name: body.first_name,
            last_name: body.last_name,
            email: body.email,
            gender: body.gender,
            job_title: body.job_title,

        });

        return res.status(201).json({
            status: "success",
            data: result,
        });

    } catch (err) {

        return res.status(500).json({
            status: "failed",
            message: err.message,
        });

    }

});


// UPDATE USER
app.patch("/api/users/:id", async (req, res) => {

    try {

        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true,
            }
        );

        if (!user) {
            return res.status(404).json({
                status: "failed",
                message: "User not found",
            });
        }

        return res.status(200).json({
            status: "success",
            data: user,
        });

    } catch (err) {

        return res.status(500).json({
            status: "failed",
            message: err.message,
        });

    }

});


// DELETE USER
app.delete("/api/users/:id", async (req, res) => {

    try {

        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({
                status: "failed",
                message: "User not found",
            });
        }

        return res.status(200).json({
            status: "success",
            message: "User deleted successfully",
        });

    } catch (err) {

        return res.status(500).json({
            status: "failed",
            message: err.message,
        });

    }

});


app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);
});