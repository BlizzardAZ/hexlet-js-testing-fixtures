import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { dirname } from 'path'
import { expect, test } from '@jest/globals'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

import reverse from '../src/index.js'

const getFixturePath = filename => path.join(__dirname, '..', '__fixtures__', filename)
const readFile = filename => fs.readFileSync(getFixturePath(filename), 'utf-8')


test('reverse', () => {
    expect(reverse('Yapl')).toEqual('lpaY')
  })

test('reverse long text', () => {
  const text = readFile('text.txt').trim()
  const result = readFile('result.txt').trim()

  expect(reverse(text)).toEqual(result)
})
