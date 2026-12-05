import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import { isString } from '../helpers/utils.js'
import { password } from '../index.js'

describe('password generation', () => {
    describe('no object options', () => {
        const passwordWithDefaultOptions = password()
        test('property success is true', () => {
            assert.equal(passwordWithDefaultOptions.success, true)
        })
        test('result is of type array', () => {
            assert.ok(Array.isArray(passwordWithDefaultOptions.result))
        })
        test('result is of type string', () => {
            assert.ok(isString(passwordWithDefaultOptions.result[0]))
        })
        test('result length is within default range', () => {
            assert.ok(passwordWithDefaultOptions.result[0].length >= 16)
            assert.ok(passwordWithDefaultOptions.result[0].length <= 32)
        })
    })
})

/// to be extended