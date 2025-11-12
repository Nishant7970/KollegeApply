import express, { type Request, type Response } from 'express'
import cors from 'cors'
import morgan from 'morgan'
import dotenv from 'dotenv'
import { randomUUID } from 'crypto'
import type { HydratedDocument } from 'mongoose'
import { FEES_DATA, UNIVERSITY_SUMMARY } from './data/universities.js'
import type { LeadPayload, StoredLead, UniversitySlug } from './types.js'
import {
  connectDatabase,
  disconnectDatabase,
  isDatabaseConnected,
} from './config/database.js'
import { LeadModel } from './models/lead.model.js'

dotenv.config()

const app = express()
const PORT = Number(process.env.PORT ?? 4000)
const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',').map((origin) => origin.trim())

const inMemoryLeads: StoredLead[] = []

const isUniversitySlug = (value: string): value is UniversitySlug =>
  value === 'sunrise' || value === 'amity'

app.use(
  cors({
    origin: allowedOrigins?.length ? allowedOrigins : true,
  }),
)
app.use(express.json())
app.use(morgan('dev'))

app.get('/health', (_req, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.get('/api/universities', (_req: Request, res: Response) => {
  res.json({
    universities: Object.values(UNIVERSITY_SUMMARY),
    count: Object.keys(UNIVERSITY_SUMMARY).length,
  })
})

app.get('/api/fees/:university', (req: Request<{ university: string }>, res: Response) => {
  const { university } = req.params

  if (!isUniversitySlug(university)) {
    res.status(404).json({
      message: 'University not found. Please use one of: sunrise, amity.',
    })
    return
  }

  res.json(FEES_DATA[university])
})

app.post('/api/lead', async (req: Request<unknown, unknown, LeadPayload>, res: Response) => {
  const payload = req.body

  if (!payload?.fullName || !payload?.email || !payload?.phone) {
    res.status(400).json({ message: 'Missing required lead details.' })
    return
  }

  const userAgentHeader = req.headers['user-agent']
  const forwardedIp = req.headers['x-forwarded-for'] as string | undefined
  const remoteAddress = req.socket.remoteAddress ?? undefined

  let ipAddress: string | undefined
  if (forwardedIp && forwardedIp.length > 0) {
    ipAddress = forwardedIp.split(',')[0]?.trim()
  } else if (remoteAddress) {
    ipAddress = remoteAddress
  }

  const receivedAtDate = new Date()
  const submittedAtDate = payload.submittedAt ? new Date(payload.submittedAt) : receivedAtDate

  const lead: StoredLead = {
    ...payload,
    id: randomUUID(),
    submittedAt: submittedAtDate.toISOString(),
    receivedAt: receivedAtDate.toISOString(),
    ...(userAgentHeader ? { userAgent: userAgentHeader } : {}),
    ...(ipAddress ? { ip: ipAddress } : {}),
  }

  let persistedToDatabase = false
  if (isDatabaseConnected()) {
    try {
      const leadDocument = new LeadModel({
        ...lead,
      })
      await leadDocument.save()
      persistedToDatabase = true
    } catch (error) {
      console.error('[MongoDB] Failed to store lead. Falling back to in-memory storage.', error)
      inMemoryLeads.push(lead)
    }
  } else {
    inMemoryLeads.push(lead)
  }

  console.info(`[Lead] ${lead.fullName} - ${lead.universityName} (${lead.course})`)

  let totalLeads = inMemoryLeads.length
  if (isDatabaseConnected()) {
    try {
      totalLeads = await LeadModel.countDocuments()
    } catch (error) {
      console.warn('[MongoDB] Unable to count documents, returning in-memory count.', error)
    }
  }

  res.status(201).json({
    message: 'Lead received successfully.',
    lead,
    totalLeads,
    persisted: persistedToDatabase && isDatabaseConnected(),
  })
})

app.get('/api/lead', async (_req, res) => {
  if (isDatabaseConnected()) {
    try {
      const documents = (await (LeadModel as unknown as any)
        .find({})
        .sort({ createdAt: -1 })) as Array<HydratedDocument<StoredLead>>
      const leads = documents.map((doc) => {
        const submittedAtValue =
          doc.submittedAt instanceof Date ? doc.submittedAt : new Date(doc.submittedAt)
        const receivedAtValue =
          doc.receivedAt instanceof Date ? doc.receivedAt : new Date(doc.receivedAt)

        return {
          id: doc.id,
          fullName: doc.fullName,
          email: doc.email,
          phone: doc.phone,
          state: doc.state,
          course: doc.course,
          intakeYear: doc.intakeYear,
          consent: doc.consent,
          universityName: doc.universityName,
          universityId: doc.universityId,
          submittedAt: submittedAtValue.toISOString(),
          source: doc.source,
          receivedAt: receivedAtValue.toISOString(),
          userAgent: doc.userAgent ?? undefined,
          ip: doc.ip ?? undefined,
        }
      })

      res.json({
        leads,
        total: leads.length,
        source: 'mongodb',
      })
      return
    } catch (error) {
      console.error('[MongoDB] Failed to fetch leads, using in-memory store.', error)
    }
  }

  res.json({
    leads: inMemoryLeads,
    total: inMemoryLeads.length,
    source: 'memory',
  })
})

app.use((req, res) => {
  res.status(404).json({
    message: 'Endpoint not found.',
    path: req.path,
  })
})

app.use((error: Error, _req: Request, res: Response, _next: express.NextFunction) => {
  console.error('Unexpected error:', error)
  res.status(500).json({
    message: 'Internal server error',
    details: error.message,
  })
})

const startServer = async () => {
  try {
    await connectDatabase()
  } catch (error) {
    console.error('[Startup] MongoDB connection failed. Continuing without persistence.', error)
  }

  const server = app.listen(PORT, () => {
    console.log(`🚀 API server listening on port ${PORT}`)
  })

  const shutdown = async () => {
    console.log('Shutting down server...')
    server.close(async () => {
      await disconnectDatabase().catch((error) =>
        console.error('[MongoDB] Error during disconnect', error),
      )
      process.exit(0)
    })
  }

  process.on('SIGINT', shutdown)
  process.on('SIGTERM', shutdown)
}

void startServer()

