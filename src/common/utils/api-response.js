class apiResponse{
    static ok(res,message,data=null){
        return res.status(200).json({
            success:true,
            message,
            data
        })

    }
    static created(res,message,data=null){
        return res.status(201).json({
            sucess:true,
            message,
            data

        })
    }
    static success(res,message,data=null){
        return res.status(200).json({
            sucess:true,
            message,
            data

        })
    }

}
export default apiResponse