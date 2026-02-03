const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const DB_PATH = path.join(__dirname, '../database.sqlite');

const db = new sqlite3.Database(DB_PATH);

db.serialize(() => {
  db.get("PRAGMA table_info(achats)", (err, row) => {
    if (err) throw err;
    db.all("PRAGMA table_info(achats)", (err, columns) => {
      if (columns.find(c => c.name === 'utilisateur_id')) {
        console.log('Colonne utilisateur_id déjà présente.');
        db.close();
        return;
      }
      db.run("ALTER TABLE achats ADD COLUMN utilisateur_id INTEGER REFERENCES utilisateurs(id)", (err) => {
        if (err) throw err;
        console.log('Colonne utilisateur_id ajoutée à achats.');
        db.close();
      });
    });
  });
});
