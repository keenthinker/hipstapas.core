import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import { isString } from '../helpers/utils.js'
import { uuid } from '../index.js'

describe('uuid generation', () => {
    describe('no object options', () => {
        const uuidWithDefaultOptions = uuid()
        test('property success is true', () => {
            assert.equal(uuidWithDefaultOptions.success, true)
        })
        test('result is of type array', () => {
            assert.ok(Array.isArray(uuidWithDefaultOptions.result))
        })
        test('result value is of type string', () => {
            assert.ok(isString(uuidWithDefaultOptions.result[0]))
        })
        test('result length is 36 characters', () => {
            assert.equal(uuidWithDefaultOptions.result[0].length, 36)
        })
    })

    describe('empty object options', () => {
        const uuidWithDefaultOptions = uuid({})
        test('property success is true', () => {
            assert.equal(uuidWithDefaultOptions.success, true)
        })
        test('result is of type array', () => {
            assert.ok(Array.isArray(uuidWithDefaultOptions.result))
        })
        test('result value is of type string', () => {
            assert.ok(isString(uuidWithDefaultOptions.result[0]))
        })
        test('result length is 36 characters', () => {
            assert.equal(uuidWithDefaultOptions.result[0].length, 36)
        })
    })

    describe('object options: resultsCount = 1', () => {
        const uuidWithDefaultOptions = uuid({
            resultsCount: 1
        })
        test('property success is true', () => {
            assert.equal(uuidWithDefaultOptions.success, true)
        })
        test('result is of type array', () => {
            assert.ok(Array.isArray(uuidWithDefaultOptions.result))
        })
        test('result is of type string', () => {
            assert.ok(isString(uuidWithDefaultOptions.result[0]))
        })
        test('result length is 36 characters', () => {
            assert.equal(uuidWithDefaultOptions.result[0].length, 36)
        })
    })

    describe('object options: resultsCount = 5', () => {
        const optionResultsCount = 5
        const uuidWithDefaultOptions = uuid({
            resultsCount: optionResultsCount
        })
        test('property success is true', () => {
            assert.equal(uuidWithDefaultOptions.success, true)
        })
        test('result is of type array', () => {
            assert.ok(Array.isArray(uuidWithDefaultOptions.result))
        })
        test('result array length is 5', () => {
            assert.equal(uuidWithDefaultOptions.result.length, optionResultsCount)
        })
    })

    describe('correct format', () => {
        const uuidWithDefaultOptions = uuid()
        test('generates UUID v4 values with the correct variant', () => {
            const generated = uuid({ resultsCount: 100 })
            assert.equal(generated.success, true)
            assert.equal(generated.result.length, 100)
            for (const value of generated.result) {
                assert.match(value, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            }
            assert.equal(new Set(generated.result).size, 100)
        })
        test('result contains 4 hyphens', () => {
            const pattern = /\-/g
            const matchResult = uuidWithDefaultOptions.result[0].match(pattern)
            assert.deepEqual(matchResult, ['-', '-', '-', '-'])
        })
    })

    describe('correct validation', () => {
        test('value of parameter resultsCount is too large', () => {
            const uuidWithDefaultOptions = uuid({
                resultsCount: 1000
            })
            assert.equal(uuidWithDefaultOptions.success, false)
            assert.ok(uuidWithDefaultOptions.error.length > 0)
            assert.deepEqual(uuidWithDefaultOptions.result, [])
        })
        test('value of parameter resultsCount is not numeric', () => {
            const uuidWithDefaultOptions = uuid({
                resultsCount: "1"
            })
            assert.equal(uuidWithDefaultOptions.success, false)
            assert.ok(uuidWithDefaultOptions.error.length > 0)
            assert.deepEqual(uuidWithDefaultOptions.result, [])
        })
    })
})
