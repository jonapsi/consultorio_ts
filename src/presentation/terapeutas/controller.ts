import type { Request, Response } from "express";

import { db } from '../../Data/postgresql/index.js';
import { terapeutas } from '../../Data/postgresql/data/schema/terapeutas.js'
import { eq } from "drizzle-orm";



export class ControllTerapeutas {


    public getTerapeuta = async (req: Request, res: Response) => {
        try {
            const result = await db.select().from(terapeutas);
            res.json(result)
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Error al obtener los terapeutas' });
        }
    };


    public getTerapeutaById = async (req: Request<{ id: number }>, res: Response) => {
        try {
            const idTerapeuta = +req.params.id;
            if (isNaN(idTerapeuta)) return res.status(401).json({ error: 'Id MUST be a number' });
            const result = await db.select()
                .from(terapeutas)
                .where(eq(terapeutas.id, idTerapeuta));
            if (result.length === 0) return res.status(404).json({ error: 'Terapeuta no encontrado' });
            console.table(result[0])
            res.json(result[0]);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Error al buscar el terapeuta' });
        }
    };

    public createTerapeuta = async (req: Request, res: Response) => {
        try {
            const { name, user_name, password } = req.body;
            if (!name || !user_name || !password) {
                return res.status(400).json({ error: 'Faltan datos: name, user_name o password' });
            }

            const newTerapeuta = await db.insert(terapeutas)
                .values({

                    name,
                    user_name,
                    password
                })
                .returning();

            res.status(201).json(newTerapeuta[0]);
        } catch (error) {

            console.error(error);
            res.status(500).json({ error: 'Error interno del servidor al crear terapeuta' });
        }
    };



    public editTerapeuta = async (req: Request<{ id: number }>, res: Response) => {
        try {
            const idTerapeuta = +req.params.id;
            if (isNaN(idTerapeuta)) return res.status(401).json({ error: 'Id MUST be a number' });
            const allowedKeys = ['id', 'name', 'user_name', 'password'];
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

            const result = await db.update(terapeutas)
                .set(dataToUpdate)
                .where(eq(terapeutas.id, idTerapeuta))
                .returning();

            res.json(result[0]);

            if (dataToUpdate.length === 0) {
                return res.status(404).json({ error: 'Terapeuta no encontrado' });
            }


        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Error interno del servidor al actualizar terapeuta' });
        }
    };


    public deleteTerapeuta = async (req: Request<{ id: number }>, res: Response) => {

        try {
            const idterapeuta = +req.params.id;
            if (isNaN(idterapeuta)) return res.status(401).json({ error: 'ID must be a number' });

            const deletedTerapeuta = await db.delete(terapeutas)
                .where(eq(terapeutas.id, idterapeuta))
                .returning();

            if (deletedTerapeuta.length === 0) {
                return res.status(404).json({ error: 'Terapeuta no encontrado para eliminar' });
            };

            res.json({
                message: 'Terapeuta eliminado',
                deletedTerapeuta: deletedTerapeuta[0]
            })

        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Error interno del servidor al eliminar terapeuta' });
        }


    };



}