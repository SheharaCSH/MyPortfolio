import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import cookieParser from 'cookie-parser'
import compress from 'compression'
import cors from 'cors'
import helmet from 'helmet'
import userRoutes from './routes/user.routes.js'
import authRoutes from './routes/auth.routes.js'
import contactRoutes from './routes/contact.routes.js'
import projectRoutes from './routes/project.routes.js'
import qualificationRoutes from './routes/qualification.routes.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const CLIENT_DIST = path.join(__dirname, '../client/dist')

const app = express()
app.use(cors())
// Allow Google Fonts (used by the portfolio) through helmet's security policy
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      ...helmet.contentSecurityPolicy.getDefaultDirectives(),
      'style-src': ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      'font-src': ["'self'", 'https://fonts.gstatic.com', 'data:'],
    },
  },
}))
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())
// Performance: gzip responses
app.use(compress())

// Health check / welcome message for the API
app.get('/api', (req, res) => {
  res.json({ message: 'Welcome to My Portfolio application.' })
})

app.use('/', userRoutes)
app.use('/', contactRoutes)
app.use('/', authRoutes)
app.use('/', projectRoutes)
app.use('/', qualificationRoutes)

// Serve the built React app (client/dist) from the same server in production.
// Performance: hashed files in /assets are cached by the browser for 1 year.
app.use('/assets', express.static(path.join(CLIENT_DIST, 'assets'), { maxAge: '1y', immutable: true }))
app.use(express.static(CLIENT_DIST))
// Any other page (e.g. /projects, /contact) returns index.html so React Router can show it
app.get(/^\/(?!api|auth).*/, (req, res, next) => {
  res.sendFile(path.join(CLIENT_DIST, 'index.html'), (err) => {
    if (err) next()
  })
})

app.use((err, req, res, next) => {
  if (err.name === 'UnauthorizedError') {
    res.status(401).json({ "error": err.name + ": " + err.message })
  } else if (err) {
    res.status(400).json({ "error": err.name + ": " + err.message })
    console.log(err)
  }
})

export default app
