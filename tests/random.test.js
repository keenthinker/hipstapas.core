import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import { random } from '../index.js'

describe('random generation', () => {
    describe('no object options', () => {
        const randomWithDefaultOptions = random()
        test('property success is true', () => {
            assert.equal(randomWithDefaultOptions.success, true)
        })
        test('result is of type array', () => {
            assert.ok(Array.isArray(randomWithDefaultOptions.result))
        })
        test('result is of type int', () => {
            assert.ok(Number.isInteger(randomWithDefaultOptions.result[0]))
        })
        test('result is within default range', () => {
            assert.ok(randomWithDefaultOptions.result[0] >= 1)
            assert.ok(randomWithDefaultOptions.result[0] <= 1048576)
        })
    })
})

/// to be extended