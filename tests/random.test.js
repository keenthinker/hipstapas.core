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
        test('configuration with noDuplicates does not lead to infinite loop', () => {
            const callResult = random({
                min: 1,
                max: 5,
                noDuplicates: true,
                resultsCount: 10
            });
            assert.strictEqual(callResult.success, false);
        })
        test('configuration with noDuplicates is in range', () => {
            const callResult = random({
                min: 1,
                max: 5,
                noDuplicates: true,
                resultsCount: 2
            });
            assert.strictEqual(callResult.result.length, 2);
            assert.strictEqual(callResult.success, true);
        })
        test('min should be less than or equal to max', () => {
            const callResult = random({
                min: 2,
                max: 1,
                resultsCount: 2
            });
            assert.strictEqual(callResult.success, false);
        })
        test('min is less than to max', () => {
            const callResult = random({
                min: 2,
                max: 5,
                resultsCount: 2
            });
            assert.strictEqual(callResult.result.length, 2);
            assert.strictEqual(callResult.success, true);
        })
        test('min is equal to max', () => {
            const callResult = random({
                min: 2,
                max: 2,
                resultsCount: 2
            });
            assert.strictEqual(callResult.result.length, 2);
            assert.strictEqual(callResult.success, true);
        })
    })
})

/// to be extended