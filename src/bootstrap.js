import userRoutes from "./Modules/user/user.routes.js";
import profileRoutes from "./Modules/profile/profile.routes.js";


export const bootstrap = (app , express) => {

    app.use(express.json());

    app.use("/users", userRoutes);
    app.use("/profile", profileRoutes);


}