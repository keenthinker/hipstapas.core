import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import { isString } from '../helpers/utils.js'
import { wordlist } from '../index.js'

describe('wordlist generation', () => {
    describe('no object options', () => {
        const wordlistWithDefaultOptions = wordlist()
        test('property success is true', () => {
            assert.equal(wordlistWithDefaultOptions.success, true)
        })
        test('result is of type array', () => {
            assert.ok(Array.isArray(wordlistWithDefaultOptions.result))
        })
        test('result is of type string', () => {
            assert.ok(isString(wordlistWithDefaultOptions.result[0]))
        })
        test('result is containing 6 words', () => {
            assert.equal(wordlistWithDefaultOptions.result[0].split(' ').length, 6)
        })
    })
})

/// to be extended