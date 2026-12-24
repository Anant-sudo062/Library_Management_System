const mongoose = require("mongoose");

// defining the book schema
const bookSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        author: {
            type: String,
            required: true,
            trim: true 
        },
        ISBN: {
            type: String,
            required: true,
            unique: true,
            trim: true,

            validate: {
                validator: function(value) {
                    const isbn = value.replace(/[-s]/g, ""). toUpperCase();

                    if (/^\d{9}[\dX]$/.test(isbn)) {
                        let sum = 0;
                        for (let i = 0; i < 10; i++) {
                            const digit = isbn[i] === "X" ? 10 : Number(isbn[i]);
                            sum += digit * (10 - i);
                        }
                        return sum % 11 === 0;
                    }
                    if (/^\d{13}$/.test(isbn)) {
                        let sum = 0;
                        for (let i = 0; i < 13; i++) {
                            sum += Number(isbn[i]) * (i % 2 === 0 ? 1 : 3);
                        }
                        return sum % 10 === 0;
                    }
                    return false;
                },
                message: "Please enter a valid ISBN-10 or ISBN-13."
            }
        },
        category: {
            type: String,
            required: true,
            trim: true 
        },
        publisher: {
            type: String,
            trim: true
        },
        publishedYear: {
            type: Number,
            min: 1000,
            max: new Date().getFullYear()
        },
        totalCopies: {
            type: Number,
            required: true,
            min: 1
        },
        availableCopies: {
            type: Number,
            required: true,
            min: 0,

            validate: {
                validator: function(value) {
                    return value <= this.totalCopies;
                },
                message: "Available copies cannot exceed total copies."
            }
        },
        shelfLocation: {
            type: String,
            trim: true 
        }
    },
    {
        timestamps: true
    }
);

const Book = mongoose.model("Book", bookSchema);
module.exports = Book;