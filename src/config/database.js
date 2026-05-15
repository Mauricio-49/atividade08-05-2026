const mongoose = require('mongoose');

const MONGO_URI =
  "mongodb+srv://mauriciopiaget_db_user:kGbpj99JAPl7JD78@banco1.wbbzff3.mongodb.net/?appName=banco1";


async function connectDatabase() {
  await mongoose.connect(MONGO_URI);
  console.log('MongoDB conectado com sucesso.');
}

module.exports = connectDatabase;




