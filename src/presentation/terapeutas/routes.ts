import { Router } from "express";
import { ControllTerapeutas } from "./controller.js";



export class TerapeutasRoutes {
    static get router(): Router {
        const router = Router();

        const controller = new ControllTerapeutas();

        router.get('/', controller.getTerapeuta);
        router.get('/:id', controller.getTerapeutaById);

        router.post('/', controller.createTerapeuta);

        router.put('/:id', controller.editTerapeuta);

        router.delete('/:id', controller.deleteTerapeuta);



        return router;


    }
}