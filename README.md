# mongo-node-fiorio

## Configurazione `.env`

Crea un file `.env` nella root del progetto con le seguenti variabili:

```env
MONGO_URI=mongodb://localhost:27017
MONGO_DBNAME=nome_database
```

- `MONGO_URI`: stringa di connessione al server MongoDB (es. locale `mongodb://localhost:27017` oppure Atlas `mongodb+srv://...`).
- `MONGO_DBNAME`: nome del database da utilizzare.
