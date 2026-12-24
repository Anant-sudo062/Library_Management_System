const mongoose = require("mongoose");

// defining the member schema
const memberSchema = new mongoose.Schema(
    {
        memberId: {
            type: String,
            required: true,
            unique: true,
            trim: true 
        },
        name: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            trim: true,
            lowercase: true,

            validate: {
                validator: function(value) {
                    return !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
                },
                message: "Please enter a valid email address."
            }
        },
        phone: {
            type: String,
            required: true,
            trim: true,

            validate: {
                validator: function(value) {
                    return /^\+?[0-9]{10,15}$/.test(value);
                },
                message: "Phone number must contain 10 to 15 digits, with an optional + prefix."
            }
        },
        department: {
            type: String,
            trim: true
        },
        address: {
            type: String,
            trim: true 
        },
        membershipDate: {
            type: Date,
            default: Date.now
        },
        status: {
            type: String,
            enum: ["active", "inactive"],
            default: "active"
        }
    },
    {
        timestamps: true
    }
);

const Member = mongoose.model("Member", memberSchema);
module.exports = Member;