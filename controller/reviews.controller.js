const pool = require("../db/mysql2");


const getAllReviews = async (req, res) => {
     //  #swagger.tags = ['Reviews']
    try {
        const [data] = await pool.query('SELECT * FROM reviews')
        console.log("reviews data", data);

        if (data.length === 0) {
            return res.status(404).json({
                success: false,
                data: null,
                message: "Reviews not found"
            })
        }

        return res.status(200).json({
            success: true,
            data: data,
            message: "Reviews fetched"
        })

    } catch (error) {

        return res.status(500).json({
            success: true,
            data: data,
            message: `Internal Server error ${data}`
        })

    }
}

const insertReviews = async (req, res) => {
    //  #swagger.tags = ['Reviews']
    try {
        const { comment, review } = req.body
        console.log(comment, review);


        const [data] = await pool.query(
            'INSERT INTO reviews (comment,review) VALUES (?,?)',
            [comment, review]

        )
        console.log("reviews inserted", data.insertId);

        const [resData] = await pool.query(
            'SELECT * FROM reviews WHERE id=?',
            [data.insertId]
        )
        console.log("resData", resData[0]);

        return res.status(200).json({
            success: true,
            data: resData[0],
            message: "Review added"
        })

    } catch (error) {
        return res.status(500).json({
          success: false,
            data: null,
            message: `Internal Server error ${resData}`
        })
    }
}


const updateReviews = async (req, res) => {
    //  #swagger.tags = ['Reviews']
    try {
        const { comment, review } = req.body
        console.log(comment, review);


        const data = await pool.query(
            'UPDATE reviews SET comment=? , review=? WHERE id=?',
            [comment, review,req.params.id]

        )
        console.log("reviews updated", data);

        const [resData] = await pool.query(
            'SELECT * FROM reviews WHERE id=?',
            [req.params.id]
        )
        console.log("resData", resData[0]);

        return res.status(200).json({
            success: true,
            data: resData[0],
            message: "Review updated"
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            data: null,
            message: `Internal Server error ${resData}`
        })
    }
}

const deleteReviews = async (req, res) => {
    //  #swagger.tags = ['Reviews']
    try {
       const [resData] = await pool.query(
            'SELECT * FROM reviews WHERE id=?',
            [req.params.id]
        )

        const data = await pool.query(
            'DELETE FROM reviews WHERE id=?',
            [req.params.id]

        )
        console.log("reviews deleted", data);

        
        console.log("resData", resData[0]);

        return res.status(200).json({
            success: true,
            data: resData[0],
            message: "Review Deleted"
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            data: null,
            message: `Internal Server error ${resData}`
        })
    }
}


module.exports = {
    getAllReviews,
    insertReviews,
    updateReviews,
    deleteReviews
}