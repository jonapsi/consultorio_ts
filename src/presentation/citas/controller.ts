import type { Request, Response } from "express";
import { db } from '../../Data/postgresql/index.js';
import { eq } from "drizzle-orm";
import { citas } from '../../Data/postgresql/data/schema/citas.js';


export class ControllerCitas {

    getCita = async (req: Request, res: Response) => {
        try {
            const result = await db.select().from(citas);
            res.json(result);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Cita no encontrada' });
        }
    };
    getCitaById = async (req: Request<{ id: number }>, res: Response) => {
        try {
            const reqId = + req.params.id;
            const result = await db.select()
                .from(citas)
                .where(eq(citas.id, reqId));
            if (result.length === 0) return res.status(400).json({ error: 'Cita no encontrada en los registros' });
            res.json(result[0]);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Cita no encontrada' });

        }
    };

    createCita = async (req: Request, res: Response) => {
        try {
            const { terapeutaId, pacienteId, nota = 'Nota pendiente' } = req.body;
            if (!terapeutaId || !pacienteId) {
                return res.status(400).json({ error: "Faltan datos para completar la cita" });
            }

            const newCita = await db.insert(citas)
                .values({
                    terapeutaId,
                    pacienteId,
                    nota
                })
                .returning();
            res.status(201).json(newCita[0]);
        } catch (error) {
            console.error(error);
            res.json({ error: error });
        }
    };

    updateCita = async (req: Request<{ id: number }>, res: Response) => {
        try {
            const reqId = + req.params.id;
            const { terapeutaId, pacienteId, nota } = req.body;
            if (!terapeutaId || !pacienteId) {
                return res.status(400).json({ error: "Faltan datos para completar la cita" });
            }

            const updatedCita = await db.update(citas)
                .set({
                    terapeutaId,
                    pacienteId,
                    nota
                })
                .where(eq(citas.id, reqId))
                .returning();
            res.status(200).json(updatedCita[0]);
        } catch (error) {
            console.error(error);
            res.json({ error: error });
        }
    };

    deleteCita = async (req: Request<{ id: number }>, res: Response) => {
        try {
            const reqId = + req.params.id;
            const deletedCita = await db.delete(citas)
                .where(eq(citas.id, reqId))
                .returning();
            res.status(200).json(deletedCita[0]);
        } catch (error) {
            console.error(error);
            res.json({ error: error });
        }
    };
}