import { Router } from "express";
import { TerapeutasRoutes } from "../terapeutas/routes.js";
import { PatientesRoutes } from "../pacientes/routes.js";
import { CitasRoutes } from "../citas/routes.js";



export class IndexGeneralRoutes {
    static get router(): Router {
        const router = Router();

        router.use('/terapeutas', TerapeutasRoutes.router);
        router.use('/pacientes', PatientesRoutes.router);
        router.use('/citas', CitasRoutes.router);

        return router;
    }
}