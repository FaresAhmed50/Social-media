// besusess logi
import prisma from "../../../prisma/prisma.client.js";

export const userService = {


    async getAllUsers() {
        return prisma.user.findMany();
    },


    async addUser(payload) {


        const userExist = await prisma.user.findUnique({
            where: {
                email : payload.email,
            }
        });

        if (userExist) {
            throw new Error("User already exists");
        }

        return  prisma.user.create({
            data: {
                name: payload.name,
                email: payload.email,
                DOB: payload.DOB,
            }
        });

    }




}