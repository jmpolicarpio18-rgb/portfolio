/**
 * AFC SME Website - Rebuild Zip Utility
 * Recreates the single-deployment Hostinger package from the current source.
 */

const { execFileSync } = require('child_process')
const fs = require('fs')
const path = require('path')

const ROOT_DIR = __dirname
const BACKEND_DIR = path.join(ROOT_DIR, 'backend')
const FRONTEND_DIST_DIR = path.join(ROOT_DIR, 'frontend', 'dist')
const DEPLOY_DIR = path.join(ROOT_DIR, 'single-deployment-hostinger-upload')
const ZIP_PATHS = [
  path.join(ROOT_DIR, 'single-deployment-hostinger-upload.zip'),
  path.join(ROOT_DIR, 'single-deployment-hostinger-upload-hostinger.zip'),
]

function ensureExists(targetPath, label) {
  if (!fs.existsSync(targetPath)) {
    throw new Error(`${label} is missing: ${targetPath}`)
  }
}

function resetDirectory(targetPath) {
  fs.rmSync(targetPath, { recursive: true, force: true })
  fs.mkdirSync(targetPath, { recursive: true })
}

function copyIfExists(sourcePath, destinationPath) {
  if (!fs.existsSync(sourcePath)) {
    return
  }

  fs.cpSync(sourcePath, destinationPath, { recursive: true, force: true })
}

function writeJsonPlaceholder(filePath) {
  fs.writeFileSync(filePath, '[]\n', 'utf8')
}

function buildDeployFolder() {
  ensureExists(path.join(FRONTEND_DIST_DIR, 'index.html'), 'Frontend build output')

  resetDirectory(DEPLOY_DIR)

  const backendFiles = [
    '.env.example',
    'email.js',
    'index.js',
    'loadEnv.js',
    'package-lock.json',
    'package.json',
  ]

  for (const fileName of backendFiles) {
    const sourcePath = path.join(BACKEND_DIR, fileName)
    ensureExists(sourcePath, `Required backend file ${fileName}`)
    fs.copyFileSync(sourcePath, path.join(DEPLOY_DIR, fileName))
  }

  fs.cpSync(FRONTEND_DIST_DIR, path.join(DEPLOY_DIR, 'public'), {
    recursive: true,
    force: true,
  })

  const deployDataDir = path.join(DEPLOY_DIR, 'data')
  fs.mkdirSync(deployDataDir, { recursive: true })

  const propertiesFile = path.join(BACKEND_DIR, 'data', 'properties.json')
  ensureExists(propertiesFile, 'Properties data file')
  fs.copyFileSync(propertiesFile, path.join(deployDataDir, 'properties.json'))

  writeJsonPlaceholder(path.join(deployDataDir, 'admin-users.json'))
  writeJsonPlaceholder(path.join(deployDataDir, 'auth-log.json'))

  copyIfExists(
    path.join(BACKEND_DIR, 'data', 'uploads'),
    path.join(deployDataDir, 'uploads'),
  )
}

function buildZipArchives() {
  for (const zipPath of ZIP_PATHS) {
    if (fs.existsSync(zipPath)) {
      fs.rmSync(zipPath, { force: true })
    }
  }

  const zipScript = `
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem
$deploy = '${DEPLOY_DIR.replace(/'/g, "''")}'
$files = Get-ChildItem -LiteralPath $deploy -Recurse -File
$zipTargets = @(
  '${ZIP_PATHS[0].replace(/'/g, "''")}',
  '${ZIP_PATHS[1].replace(/'/g, "''")}'
)
foreach ($zipPath in $zipTargets) {
  $zip = [System.IO.Compression.ZipFile]::Open($zipPath, [System.IO.Compression.ZipArchiveMode]::Create)
  try {
    foreach ($file in $files) {
      $relative = $file.FullName.Substring($deploy.Length + 1).Replace('\\', '/')
      [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
        $zip,
        $file.FullName,
        $relative,
        [System.IO.Compression.CompressionLevel]::Optimal
      ) | Out-Null
    }
  } finally {
    $zip.Dispose()
  }
}
`

  execFileSync(
    'powershell.exe',
    ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', zipScript],
    { cwd: ROOT_DIR, stdio: 'inherit' },
  )
}

function main() {
  console.log('--- Rebuilding single-deployment package ---')
  buildDeployFolder()
  buildZipArchives()
  console.log('Done:')
  console.log(`- ${DEPLOY_DIR}`)
  for (const zipPath of ZIP_PATHS) {
    const sizeMb = (fs.statSync(zipPath).size / 1024 / 1024).toFixed(2)
    console.log(`- ${zipPath} (${sizeMb} MB)`)
  }
}

try {
  main()
} catch (error) {
  console.error(error.message)
  process.exit(1)
}
