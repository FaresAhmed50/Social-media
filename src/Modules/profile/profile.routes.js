import {Router} from "express";


const ProfileRoutes = Router();


ProfileRoutes.get("/", (req, res) => {
    return res.status(200).json({
        massage: "Welcome to the Profile"
    })
});



export default ProfileRoutes;