const { test, expect } = require('@playwright/test');
const { readJson } = require('../../utils/fsHelper');

test('UI-02 | Read previous outcome and assert content exists', async () => {

    const data = readJson('artifacts/test-outcome.json');

    test.skip(!data, 'Dependent outcome file missing: artifacts/test-outcome.json');

    expect(data.email).toBeTruthy();
    expect(data.result).toBeTruthy();

});