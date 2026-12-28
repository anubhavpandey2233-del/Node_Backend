const Categories = require("../model/categories.model")
const { uploadImg, deleteImg } = require("../service/cloudinary")
const fs = require("fs")


const getCategory = async (req, res) => {
    //  #swagger.tags = ['Category']
    const CategoryData = await Categories.findById(req.params._id)

    try {
        if (!CategoryData) {
            return res.status(400).json({
                success: false,
                data: [],
                message: "Data not fetched"
            })
        }

        res.status(200).json({
            success: true,
            data: CategoryData,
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

const getAllCategories = async (req, res) => {
    //  #swagger.tags = ['Category']
    const CategoryData = await Categories.find()

    // console.log("useruserrrrrrrrr", req.user);


    try {
        if (!CategoryData) {
            return res.status(400).json({
                success: false,
                data: [],
                message: "Data not fetched"
            })
        }

        res.status(200).json({
            success: true,
            data: CategoryData,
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

const addCategories = async (req, res) => {
    //  #swagger.tags = ['Category']

    /*
        #swagger.consumes = ['multipart/form-data']
        #swagger.parameters['category_img'] = {
            in: 'formData',
            type: 'file',
            description: 'Category Image',
        }
        #swagger.parameters['name'] = {
            in: 'formData',
            type: 'string',
            description: 'Category Name',
        }
        #swagger.parameters['description'] = {
            in: 'formData',
            type: 'string',
            description: 'Category description',
        }
    }*/


    // ************************************************************

    // console.log(req.body);
    // console.log("Controller", req?.files);

    // let allFiles = []

    // req?.files?.map((v) => {
    //     allFiles?.push(v.path)
    // })

    // let obj = {}

    const { public_id, url } = await uploadImg(req?.file?.path)

    //     if(req?.body?.category_id !== 'null'){
    //         obj ={...req?.body, category_img: allFiles, parent_category_id:req?.body?.category_id }
    //     }else{
    //         obj = { ...req?.body, category_img: allFiles}

    //     }

    //      console.log("objobjobjobjobj",obj)
    // // ..............
    const AddCategory = await Categories?.create({
        ...req?.body,
            parent_category_id:
        req.body.category_id && req.body.category_id !== 'null'
            ? req.body.category_id
            : null,

        category_img: {
            public_id,
            url
        }
    });

    await fs.unlinkSync(req?.file?.path)

    try {
        if (!AddCategory) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "Category not added"
            })
        }
        res.status(200).json({
            success: true,
            data: AddCategory,
            message: "Category added"
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            data: null,
            message: "Internal server error" + error.message
        })
    }
}

const deleteCategories = async (req, res) => {
    //  #swagger.tags = ['Category']
    try {

        console.log("req.params._idreq.params._id", req.params._id);

        const cat = await Categories.findById(req.params._id);

        if (!cat) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }


        if (cat.category_img?.public_id) {
            await deleteImg(cat.category_img.public_id);
        }

        const DeleteCategory = await Categories.findByIdAndDelete(req.params._id);

        if (!DeleteCategory) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "Category not deleted"
            })
        }
        res.status(200).json({
            success: true,
            data: DeleteCategory,
            message: "Category deleted"
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            data: null,
            message: "Internal server error" + error.message
        })
    }
}


const editCategories = async (req, res) => {
    //  #swagger.tags = ['Category']


    /*
    #swagger.consumes = ['multipart/form-data']  
    #swagger.parameters['category_img'] = {
        in: 'formData',
        type: 'file',
        description: 'Category Image',
}
        #swagger.parameters['name'] = {
        in: 'formData',
        type: 'string',
        description: 'Category Name',
}

#swagger.parameters['description'] = {
        in: 'formData',
        type: 'string',
        description: 'Category description',
}
*/


    try {

        console.log("req?.file", req?.file);

        console.log("req?.bodyreq?.body", req?.body);

        if (req?.body?.parent_category_id === 'undefined' || req?.body?.parent_category_id === undefined) {
            delete req?.body?.parent_category_id
        }

        console.log("okk");


        if (req?.file) {

            const cat = await Categories.findById(req.params._id)

            console.log("cat", cat);



            await deleteImg(cat?.category_img?.public_id)

            const { public_id, url } = await uploadImg(req?.file?.path)

            await fs.unlinkSync(req?.file?.path)

            const EditCategory = await Categories.findByIdAndUpdate(
                req.params._id,
                {
                    ...req.body,
                    category_img: {
                        public_id,
                        url
                    }

                },
                { new: true }
            )

            if (!EditCategory) {
                return res.status(400).json({
                    success: false,
                    data: null,
                    message: "Category not updated"
                })
            }
            res.status(200).json({
                success: true,
                data: EditCategory,
                message: "Category updated"
            })

        } else {
            const EditCategory = await Categories.findByIdAndUpdate(
                req.params._id,
                req.body,
                { new: true }
            )

            if (!EditCategory) {
                return res.status(400).json({
                    success: false,
                    data: null,
                    message: "Category not updated"
                })
            }
            res.status(200).json({
                success: true,
                data: EditCategory,
                message: "Category updated"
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
    //  #swagger.tags = ['Category']
    try {

        const CategoryData = await Categories.aggregate(
            [
                {
                    $match: {
                        name: req.params.name
                    }
                }
            ]

        )


        if (CategoryData.length === 0) {
            return res.status(400).json({
                success: false,
                data: [],
                message: "Data not found"
            })
        }

        res.status(200).json({
            success: true,
            data: CategoryData,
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

module.exports = {
    getCategory,
    getAllCategories,
    addCategories,
    deleteCategories,
    editCategories,
    searchbyname
}