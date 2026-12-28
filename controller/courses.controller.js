const Courses = require('../model/courses.model')
const mongoose = require('mongoose')
const fs = require('fs');
const { uploadImg, deleteImg } = require('../service/cloudinary');

const getAllCourses = async (req, res) => {
    // #swagger.tags = ['Course']

    try {
        const courseData = await Courses.find();

        return res.status(200).json({
            success: true,
            data: courseData,
            message: "Courses Found"

        });

    } catch (error) {
        console.log("Get All Courses Error:", error);

        return res.status(500).json({
            success: false,
            data: [],
            message: "Internal server error: " + error.message
        });
    }
};


const getCourse = async (req, res) => {
    //  #swagger.tags = ['Course']


    try {
        const CourseData = await Courses.findById(req.params._id)
        if (!CourseData) {
            return res.status(400).json({
                success: false,
                data: [],
                message: "Data not fetched"
            })
        }

        res.status(200).json({
            success: true,
            data: CourseData,
            message: "Data fetched"
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            data: [],
            message: "Internal server error" + error.message
        })
    }
}

function doSomethingAsync(value) {
    return new Promise(async (resolve) => {
        const { public_id, url } = await uploadImg(value.path)
        resolve({ public_id, url })
    });
}

const addCourses = async (req, res) => {
    //  #swagger.tags = ['Course']
    try {
        console.log("Course body:", req.body);
        console.log("Course files:",);

        const allFiles = [];

        req.files?.map(async (v) => {
            allFiles.push(doSomethingAsync(v));
        })

        Promise.all(allFiles)
            .then(async(results) => {
                console.log("All done", results);

                req.files?.map(async (v) => {
                    const { public_id, url } = await uploadImg(v?.path)
                })

                const AddCourse = await Courses.create({
                    ...req.body,
                    course_img: results
                });
// https://stackoverflow.com/questions/31426740/how-to-return-many-promises-and-wait-for-them-all-before-doing-other-stuff

                req?.files?.map(async (v) => {
                    await fs.unlinkSync(v.path)

                })


                return res.status(200).json({
                    success: true,
                    data: AddCourse,
                    message: "Course added"
                });

            })
            .catch((e) => {
                // Handle errors here
            });




    } catch (error) {
        console.log("Add Course Error:", error);

        return res.status(500).json({
            success: false,
            data: null,
            message: "Internal server error: " + error.message
        });
    }
};

const deleteCourse = async (req, res) => {
    //  #swagger.tags = ['Course']
    try {

        console.log("req.params._idreq.params._id", req.params._id);

        const course = await Courses.findById(req.params._id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        course.course_img?.map(async (v) => {

            await deleteImg(v.public_id);

        })

        const delCourse = await Courses.findByIdAndDelete(req.params._id)

        if (!delCourse) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "Course not deleted"
            })
        }
        res.status(200).json({
            success: true,
            data: delCourse,
            message: "Course deleted"
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            data: null,
            message: "Internal server error" + error.message
        })
    }
}

const editCourse = async (req, res) => {
    //  #swagger.tags = ['Course']
    try {

        //1. only change data
        //2. change data & change image


        //check req.files    2.     log new file come
        //   no req.files    1.

        console.log("Course updated files....", req.files);



        if (req.files.length > 0) {

            // findById(req.body._id)
            //delete old images         fs  unlinkSyn

            const oldData = await Courses.findById(req.params._id)

            console.log("req.body._id req.body._id", oldData)

            console.log("Course body bodybodybody :", req.body);

            oldData?.course_img?.map((v) => {
                fs.unlinkSync(v)
            })


            let allFiles = []

            req.files?.forEach((v) => {
                allFiles.push(v.path);
            });


            const EditCourse = await Courses.findByIdAndUpdate(
                req.params._id,
                { ...req.body, course_img: allFiles },
                { new: true }
            )

            if (!EditCourse) {
                return res.status(400).json({
                    success: false,
                    data: null,
                    message: "Course not updated"
                })
            }
            res.status(200).json({
                success: true,
                data: EditCourse,
                message: "Course updated"
            })




        } else {
            console.log("bodyyyyyyyyyyyyy", req.body);

            const EditCourse = await Courses.findByIdAndUpdate(
                req.params._id,
                req.body,
                { new: true }
            )

            if (!EditCourse) {
                return res.status(400).json({
                    success: false,
                    data: null,
                    message: "Course not updated"
                })
            }
            res.status(200).json({
                success: true,
                data: EditCourse,
                message: "Course updated"
            })

        }


    } catch (error) {
        res.status(500).json({
            success: false,
            data: null,
            message: "Internal server error" + error.message
        })
    }
}

const searchbyname = async (req, res) => {
    //  #swagger.tags = ['Course']
    try {

        const CourseData = await Courses.aggregate(
            [
                {
                    $match: {
                        name: req.params.name
                    }
                }
            ]

        )


        if (CourseData.length === 0) {
            return res.status(400).json({
                success: false,
                data: [],
                message: "Data not found"
            })
        }

        res.status(200).json({
            success: true,
            data: CourseData,
            message: "Data found"
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            data: [],
            message: "Internal server error" + error.message
        })
    }
}

const search = async (req, res) => {
    try {
        const {
            name,
            description,
            min,
            max,
            category,
            company,
            page = 1,
            limit = 10,
            sortBy = "createdAt",
            sortOrder = "asc"
        } = req?.query

        console.log(name, description);

        const filter = {}

        filter.$or = []
        filter.$and = []


        if (name) {
            filter.$or.push({ name: { "$regex": name, "$options": 'i' } })

        }

        if (description) {
            filter.$or.push({ description: { "$regex": description, "$options": 'i' } })
        }

        if (min && !max) {
            filter.$or.push({
                fees: { $gte: Number(min) }
            })
        }

        if (max && !min) {
            filter.$or.push({
                fees: { $lte: Number(max) }
            })
        }

        if (min && max) {
            filter.$or.push({
                fees: { $gte: Number(min), $lte: Number(max) }
            })
        }

        if (category) {
            filter.$and.push({
                category_id: new mongoose.Types.ObjectId(category)
            })

        }

        if (company) {
            filter.$and.push({
                company_id: new mongoose.Types.ObjectId(company)
            })

        }


        console.log("filter", filter);

        const sortData = {
            [sortBy]: sortOrder === 'asc' ? 1 : -1
        }

        console.log(sortData)

        const courseData = await Courses.find(filter)
            .sort(sortData)
            .skip(page)
            .limit(limit)

        console.log(courseData);


        return res.status(200).json({
            success: true,
            data: courseData,
            message: "Filtered data fetched"
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            data: null,
            message: `Internal server error ${error.message}`
        })

    }
}

module.exports = {
    getAllCourses,
    addCourses,
    deleteCourse,
    editCourse,
    getCourse,
    searchbyname,
    search
}