const Joi = require("joi")

const pick = (reqObj, keys) => {
    return keys.reduce((acc, v) => {
        if (reqObj && reqObj.hasOwnProperty(v)) {
            // console.log("sasasas", v);

            acc[v] = reqObj[v]


        }
        return acc
    }, {})
}


const validate = (schema) => async (req, res, next) => {

    try {
        // console.log("schema", schema);

        console.log(Object.keys(schema));

        const x = pick(req, Object.keys(schema))

        console.log(x);


        const { value, error } = await Joi.compile(schema).validate(x, { abortEarly: false })

        // console.log(error?.details);

        if (error) {
            const msg = error?.details.map((v) => v.message).join(",")
            // console.log(msg);

            return res.status(400).json({
                success: false,
                data: null,
                message: `Validation Error ${msg}`
            })

        }
        console.log("value", value);


        Object.assign(req, value)

        next()


    } catch (error) {
        console.log(error);

    }
}

module.exports = validate