const cloudinary = require('cloudinary').v2

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_CLOUD_API,
    api_secret: process.env.CLOUDINARY_CLOUD_SECRET
});

const uploadImg = async (imagePath) => {
    try {
        const options = {
            use_filename: true,
            unique_filename: false,
            overwrite: true,
            resource_type: 'auto',
        };

        const result = await cloudinary.uploader.upload(imagePath, options);
        console.log("result", result);

        if (result) {
            return {
                public_id: result?.public_id,
                url: result?.url
            }
        }

    } catch (error) {
        // console.log("error", error);

        throw new Error(`Cloudinary doc upload error ${error.message}`)

    }
}

const deleteImg = async (public_id) => {
    try {
        await cloudinary.uploader.destroy(public_id);
    } catch (error) {
        throw new Error(`Cloudinary doc delete error ${error.message}`)
    }
}



module.exports = {
    uploadImg,
    deleteImg
}