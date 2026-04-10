import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import dotenv from 'dotenv'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export function resolveServerPath(value, fallbackRelativePath = '') {
  const rawValue = String(value || '').trim()
  if (rawValue) {
    return path.isAbsolute(rawValue)
      ? rawValue
      : path.resolve(process.cwd(), rawValue)
  }

  if (!fallbackRelativePath) {
    return ''
  }

  return path.resolve(__dirname, fallbackRelativePath)
}

export function loadServerEnv() {
  const candidates = [
    process.env.SERVER_ENV_FILE,
    path.resolve(process.cwd(), '.env'),
    path.resolve(process.cwd(), 'backend/.env'),
    path.resolve(__dirname, '.env'),
  ]

  const visited = new Set()

  for (const candidate of candidates) {
    const resolved = resolveServerPath(candidate)
    if (!resolved || visited.has(resolved) || !fs.existsSync(resolved)) continue

    dotenv.config({
      path: resolved,
      override: false,
    })

    visited.add(resolved)
  }
}
