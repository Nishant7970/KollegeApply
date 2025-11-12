import mongoose from 'mongoose'

const DEFAULT_OPTIONS: mongoose.ConnectOptions = {
  autoIndex: true,
  serverSelectionTimeoutMS: 10_000,
}

export const connectDatabase = async () => {
  const { MONGO_URI } = process.env

  if (!MONGO_URI) {
    console.warn('[MongoDB] MONGO_URI not provided. Leads will not be persisted.')
    return
  }

  if (mongoose.connection.readyState === 1) {
    return
  }

  try {
    await mongoose.connect(MONGO_URI, DEFAULT_OPTIONS)
    console.log('[MongoDB] Connected to database')
  } catch (error) {
    console.error('[MongoDB] Connection failed', error)
    throw error
  }
}

export const disconnectDatabase = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect()
  }
}

export const isDatabaseConnected = () => mongoose.connection.readyState === 1

