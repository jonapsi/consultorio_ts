import { Router } from "express";
import { ControllerCitas } from "./controller.js";




export class CitasRoutes {
    static get router(): Router {
        const router = Router();

        const controllerCitas = new ControllerCitas();

        router.get('/', controllerCitas.getCita);


        return router;
    }
}