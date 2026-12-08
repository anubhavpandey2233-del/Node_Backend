const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
    price: {
        type: Number,
        required:true
    },
    course_id: {
        type: mongoose.Types.ObjectId,
        ref: "Courses",
        required: true
    },

})
const cartSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Types.ObjectId,
        ref: "user",
        required: true
    },
    items: {
        type: [itemSchema],
        required:true,
        trim: true,
    },
    status: {
        type: String,
        default: "pending"
    }

},
    {
        timestamps: true,
        versionKey: false,
    }

);

const Carts = mongoose.model('Carts', cartSchema);

module.exports = Carts