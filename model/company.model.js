const mongoose = require('mongoose');

const companySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,

        },
        description: {
            type: String,
            trim: true,
        },

    },
    {
        timestamps: true,
        versionKey: false
    }
);

const Company = mongoose.model('companies', companySchema);

module.exports = Company