const assert = require('node:assert/strict');
const { test } = require('node:test');
const { newOrder } = require('../src/order');
const { newTimeId } = require('../src/ids');

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

test('an order gets an id and a ref', () => {
  const o = newOrder(['a']);
  assert.match(o.id, UUID);
  assert.match(o.ref, UUID);
  assert.notEqual(o.id, o.ref);
});

test('time ids are uuids', () => {
  assert.match(newTimeId(), UUID);
});
