const mongoose = require("mongoose");

// defining the user schema
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            minlength: [2, "Name must contain at least 2 characters."]
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,

            match:[
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                "Please enter a valid email address."
            ]
        },
        password: {
            type: String,
            required: true,
            minlength: [8, "Password must contain at least 8 characters."]
        },
        role: {
            type: String,
            enum: ["admin", "librarian"],
            default: "librarian"
        }
    },
    {
        timestamps: true
    }
);

const User = mongoose.model("User", userSchema);
module.exports = User;