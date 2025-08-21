const express = require('express')
const { MongoClient } = require('mongodb');
const dotenv = require('dotenv')
const bodyparser = require('body-parser')
var cors = require('cors')

dotenv.config()
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);
const port = 3000
const dbName = 'passop';

const app = express()
client.connect();

app.use(bodyparser.json())
app.use(cors())


app.get('/',async (req, res) => {
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResults = await collection.find({}).toArray();
  res.send(findResults)
})

//Save password
app.post('/',async (req, res) => {
  const password = req.body
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResults = await collection.insertOne(password);
  res.send({ "success": true, "result": findResults })
})

// Delete password
app.delete('/',async (req, res) => {
  const password = req.body
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResults = await collection.deleteOne(password);
  res.send({ "success": true, "result": findResults })
})

app.listen(port, () => {
  console.log(`Example app listening on port ${3000}`)
})
