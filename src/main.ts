import { MongoClient } from "mongodb";
import 'dotenv/config'
import { deleteManyRistorante, insertRistorante } from "./ristoranti.js";
import type {TypeRistoranteInsert} from './ristoranti.js'

const uri = process.env.MONGO_URI;
const dbname = process.env.MONGO_DBNAME;

if(!uri || !dbname){
    throw new Error("Errore .ENV: MONGO_URI o MONGO_DBNAME non esiste")
}

const mongoClient = new MongoClient(uri);

const dbFood = mongoClient.db(dbname);

// console.log(await dbFood.command({ping: 1}))

// const countRistoranti = await dbFood.collection("ristoranti").countDocuments();

// console.log("Ristoranti " + countRistoranti)

// const maxTimeMS = 60000;


// const filter = {
//   'cucina': 'pizza'
// };

// const projection = {
//   'nome': 1, 
//   '_id': 0
// };

// const sort = {
//   'nome': -1
// };

// const ristorantiPizza = dbFood.collection("ristoranti")
//     .find(filter, { projection, sort:{nome:-1}, maxTimeMS })

// const result = await ristorantiPizza.toArray();

// console.log(result)

// const ordiniWRistorantiInfo = await dbFood.collection("ordini").aggregate(
// [
//   {
//     $lookup:
//       /**
//        * from: The target collection.
//        * localField: The local join field.
//        * foreignField: The target join field.
//        * as: The name for the results.
//        * pipeline: Optional pipeline to run on the foreign collection.
//        * let: Optional variables to use in the pipeline field stages.
//        */
//       {
//         from: "ristoranti",
//         localField: "ristoranteId",
//         foreignField: "_id",
//         as: "Risultato"
//       }
//   },
//   {
//     $limit:
//       /**
//        * Provide the number of documents to limit.
//        */
//       5
//   }
// ]
// ).toArray();

// console.log(ordiniWRistorantiInfo)

// const BurgerKing: TypeRistoranteInsert = {
//     nome: "BurgerKing",
//     cucina: "fast food",
//     zona: "Tre Torri"
// }

// const insertBKResurt = await insertRistorante(dbFood, BurgerKing)

// console.log(insertBKResurt)

// const Spontini: TypeRistoranteInsert = {
//     nome: "Spontini",
//     cucina: "pizza",
//     zona: "Cesano Boscone"
// }

// const PaninoPerfetto: TypeRistoranteInsert = {
//     nome: "Panino Perfetto",
//     cucina: "panini",
//     zona: "Lodi City"
// }

// const insertManyResurt = await insertRistorante(dbFood, [Spontini, PaninoPerfetto])

// console.log(insertManyResurt)

const ristoranteIdsDaEliminare: string[] = [
    "6b23c97410b3c5138b31e1f1",
    "6b23c7ca8d1a09cc7880a17e",
];

const deleteManyResult = await deleteManyRistorante(dbFood, ristoranteIdsDaEliminare);

console.log(deleteManyResult);