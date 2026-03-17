// control req and res


import {userService} from "./user.service.js";

export const userController = {

    async getAllUsers(req, res , next) {
        try {
            const users = await userService.getAllUsers();

            return res.status(200).json({
                massage: "success",
                data: users,
            });
        }catch (error) {
            next(error);
        }
    },

    async addUser(req, res , next) {

        const payload = {
            name : req.body.name,
            email : req.body.email,
            DOB : req.body.DOB,
        }

        const user = await userService.addUser(payload);

        return res.status(200).json({
            massage: "user added success",
            user: user,
        })
    }

}