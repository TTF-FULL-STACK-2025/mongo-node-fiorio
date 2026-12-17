import { ObjectId, type Db } from "mongodb";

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

export const deleteOneRistorante = async (db: Db, ristoranteId: string) => {

    return db.collection(COLLECTION).deleteOne({
        _id: new ObjectId(ristoranteId),
    });

}

export const deleteManyRistorante = async (db: Db, ristoranteIds: string[]) => {

    return db.collection(COLLECTION).deleteMany({
        _id: { $in: ristoranteIds.map((id) => new ObjectId(id)) },
    });

}

const updateOneResult = "";