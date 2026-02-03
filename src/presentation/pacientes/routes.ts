import { Router } from 'express';
import { ControllerPatientes } from './controller.js';


export class PatientesRoutes {
    static get router(): Router {
        const router = Router();

        const controllerPatientes = new ControllerPatientes();

        router.get('/', controllerPatientes.getAllPacientes);
        router.get('/:id', controllerPatientes.getPacienteById);

        router.post('/', controllerPatientes.createPaciente);

        router.put('/:id', controllerPatientes.editPaciente);

        router.delete('/:id', controllerPatientes.deletePaciente)



        return router;
    }
}