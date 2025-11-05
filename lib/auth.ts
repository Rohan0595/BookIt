import { hash, compare } from "bcryptjs"
import { getDatabase } from "./db"

export async function hashPassword(password: string) {
  return hash(password, 10)
}

export async function verifyPassword(password: string, hashedPassword: string) {
  return compare(password, hashedPassword)
}

export async function createUser(email: string, password: string, name: string) {
  const db = await getDatabase()
  const hashedPassword = await hashPassword(password)

  const result = await db.collection("users").insertOne({
    email,
    password: hashedPassword,
    name,
    createdAt: new Date(),
  })

  return result.insertedId
}

export async function getUserByEmail(email: string) {
  const db = await getDatabase()
  return db.collection("users").findOne({ email })
}
