const Company = require("../model/company.model")

const getAllComapany = async (req, res) => {
    //  #swagger.tags = ['Company']
    const companyData = await Company.find()

    try {
        if (!companyData) {
            return res.status(400).json({
                success: false,
                data: [],
                message: "Company Data not found"
            })
        } else {
            return res.status(200).json({
                success: true,
                data: companyData,
                message: "Company Data Found"
            })
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            data: [],
            message: "Internal server error" + error.message
        })
    }
}

const AddComapny =async (req, res) => {
     //  #swagger.tags = ['Company']
    
        try {
          
    
            const AddCompany = await Company.create(req.body);
    
            return res.status(200).json({
                success: true,
                data: AddCompany,
                message: "Company added"
            });
    
        } catch (error) {
            console.log("Add Company Error:", error);
    
            return res.status(500).json({
                success: false,
                data: null,
                message: "Internal server error: " + error.message
            });
        }
}

const deleteComapany=async(req,res)=>{
    //  #swagger.tags = ['Company']
    try {

    
        console.log("req.params._idreq.params._id", req.params._id);
        
        const deleteCompany = await Company.findByIdAndDelete(req.params._id)

        if (!deleteCompany) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "Company not deleted"
            })
        }
        res.status(200).json({
            success: true,
            data: deleteCompany,
            message: "Company deleted"
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            data: null,
            message: "Internal server error" + error.message
        })
    }
}

module.exports = {
    getAllComapany,
    AddComapny,
    deleteComapany
}