import type { Db } from "mongodb";

const COLLECTION = "ristoranti";

export type TypeRistoranteInsert = {
    nome: string,
    cucina: string, 
    zona: string
}

export const insertRistorante = async (db: Db, ristorante: TypeRistoranteInsert | TypeRistoranteInsert[]) => {

    if(Array.isArray(ristorante)){
        return await db.collection(COLLECTION).insertMany(ristorante);
    }else{
        return await db.collection(COLLECTION).insertOne(ristorante);
    }

}