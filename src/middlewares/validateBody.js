const validateBody = (req, res, next) => {
    if(!req.body){
        return res.status(400).json({error: "No se proporciona el body / payload."});
    }

    next();
};

export default validateBody;