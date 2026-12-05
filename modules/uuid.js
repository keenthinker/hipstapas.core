import { randomUUID } from 'node:crypto';
import { validate } from '../helpers/validator.js';
import { generationResult, emptyObject } from '../helpers/utils.js';

function generateUuids(resultsCount)
{
    const uuids = [];
    for (let count = 0; count < resultsCount; count++) {
        uuids.push(randomUUID());
    }

    return uuids;
}

/**
 * Validate the input and generate UUIDs using the passed 
 * configuration or use the default configuration values if an option is missing 
 * @param {*} options 
 */
function validateAndGenerateUuids(options = emptyObject()) {
    const resultsCountParameter = options.resultsCount;
    const resultsCount = 1;
    const validateResultsCount = validate(resultsCountParameter, {
        rules: [
                {
                    check: Number.isInteger,
                    "message": "Only numbers between 1 and 100 are allowed as values for the query parameter 'resultsCount'. Example: https://hipstapas.dev/api/uuid?resultsCount=10"  
                },
                {
                    check: value => value >= 1 && value <= 100,
                    "message": "The value of the query parameter 'resultsCount' must be between 1 and 100. Example: https://hipstapas.dev/api/uuid?resultsCount=10"
                }
            ]
    }, resultsCount);

    const results = validateResultsCount.success ? generateUuids(validateResultsCount.value) : [];

    return generationResult(validateResultsCount, results);
}

export { validateAndGenerateUuids };