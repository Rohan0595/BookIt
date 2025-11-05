import { MongoClient } from "mongodb"

let cachedClient: MongoClient | null = null

export async function connectToDatabase() {
  if (cachedClient) {
    return cachedClient
  }

  const client = new MongoClient(process.env.MONGODB_URI || "mongodb://localhost:27017")
  await client.connect()
  cachedClient = client
  return client
}

export async function getDatabase() {
  const client = await connectToDatabase()
  return client.db("bookit")
}
