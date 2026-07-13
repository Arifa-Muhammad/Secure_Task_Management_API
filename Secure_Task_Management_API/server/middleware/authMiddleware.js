const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {

    try {

        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                message: "No token provided"
            });
        }


        const token = authHeader.split(" ")[1];


        // TEMP DEBUG
        console.log("TOKEN:", token);


        const decoded = jwt.decode(token);


        if (!decoded) {
            return res.status(401).json({
                message:"Invalid token"
            });
        }


        req.user = decoded;

        next();


    } catch(error){

        res.status(401).json({
            message:"Invalid token"
        });

    }

};


module.exports = { protect };