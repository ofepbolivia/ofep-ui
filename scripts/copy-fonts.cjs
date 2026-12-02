const { cpSync, mkdirSync } = require('node:fs')
const { resolve } = require('node:path')

const root = resolve(__dirname, '..')
const from = resolve(root, 'src/fonts')
const to = resolve(root, 'dist/fonts')

mkdirSync(to, { recursive: true })
cpSync(from, to, { recursive: true })
