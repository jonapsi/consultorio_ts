import type { Request, Response } from "express";
import { db } from '../../Data/postgresql/index.js';
import { eq } from "drizzle-orm";
import { pacientes } from "../../Data/postgresql/data/schema/patientes.js";




export class ControllerPatientes {

    public getAllPacientes = async (req: Request, res: Response) => {
        try {
            const result = await db.select().from(pacientes);
            res.json(result)
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Error al consultar al paciente' });
        }
    };

    public getPacienteById = async (req: Request<{ id: number }>, res: Response) => {
        try {
            const idPaciente = +req.params.id;
            if (isNaN(idPaciente)) return res.status(401).json({ error: 'Id MUST be a number' });
            const result = await db.select()
                .from(pacientes)
                .where(eq(pacientes.id, idPaciente));
            if (result.length === 0) return res.status(404).json({ error: 'Paciente no encontrado' });
            console.table(result[0])
            res.json(result[0]);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Error al buscar Paciente' });
        }
    };

    public createPaciente = async (req: Request, res: Response) => {
        try {
            const { name, dx = 'Por evaluar', terapeutaId } = req.body;
            if (!name) {
                return res.status(400).json({ error: 'Faltan datos: name' });
            }

            const newPaciente = await db.insert(pacientes)
                .values({

                    name,
                    dx,
                    terapeutaId
                })
                .returning();

            res.status(201).json(newPaciente[0]);
        } catch (error) {

            console.error(error);
            res.status(500).json({ error: 'Error interno del servidor al crear Paciente' });
        }
    };

    public editPaciente = async (req: Request<{ id: number }>, res: Response) => {
        try {
            const idPaciente = +req.params.id;
            if (isNaN(idPaciente)) return res.status(401).json({ error: 'Id MUST be a number' });
            const allowedKeys = ['name', 'dx', 'terapeutaId'];
            const keys = Object.keys(req.body);
            const invalidKeys = keys.filter(key => !allowedKeys.includes(key));

            if (invalidKeys.length > 0) {
                return res.status(404).json({
                    error: `Datos no permitidos: ${invalidKeys.join(', ')}`
                });
            }

            if (keys.length === 0) {
                return res.status(400).json({ error: 'Debes enviar al menos un elemento para actualizar' })
            }

            const dataToUpdate = { ...req.body };
            delete dataToUpdate.id;

            const result = await db.update(pacientes)
                .set(dataToUpdate)
                .where(eq(pacientes.id, idPaciente))
                .returning();

            res.json(result[0]);

            if (result.length === 0) {
                return res.status(404).json({ error: 'Paciente no encontrado' });
            }


        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Error interno del servidor al actualizar Paciente' });
        }
    };

    public deletePaciente = async (req: Request<{ id: number }>, res: Response) => {

        try {
            const idPaciente = +req.params.id;
            if (isNaN(idPaciente)) return res.status(401).json({ error: 'ID must be a number' });

            const deletedPaciente = await db.delete(pacientes)
                .where(eq(pacientes.id, idPaciente))
                .returning();

            if (deletedPaciente.length === 0) {
                return res.status(404).json({ error: 'Paciente no encontrado para eliminar' });
            };

            res.json({
                message: 'Paciente eliminado',
                deletedPaciente: deletedPaciente[0]
            })

        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Error interno del servidor al eliminar Paciente' });
        }


    };

}