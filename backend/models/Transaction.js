const mongoose = require("mongoose");

// defining the transaction schema
const transactionSchema = new mongoose.Schema(
    {
        book: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Book",
            required: true 
        },
        member: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Member",
            required: true 
        },
        issueDate: {
            type: Date,
            required: true,
            default: Date.now
        },
        dueDate: {
            type: Date,
            required: true,
            
            validate: {
                validator: function(value) {
                    return !this.issueDate || value > this.issueDate;
                },
                message: "Due date must be after the issue date."
            }
        },
        returnDate: {
            type: Date,
            default: null,

            validate:{
                validator: function(value) {
                    return value === null || !this.issueDate || value >= this.issueDate;
                },
                message: "Return date cannot be earlier than the issue date."
            }
        },
        status: {
            type: String,
            enum: ["issued", "returned", "missing"],
            default: "issued"
        },
        fine: {
            type: Number,
            default: 0,
            min: 0
        }
    },
    {
        timestamps: true 
    }
);

const Transaction = mongoose.model("Transaction", transactionSchema);
module.exports = Transaction;