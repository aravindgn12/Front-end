const { test } = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { createApp } = require('./server');

const book = { author_name: 'A. Example', book_name: 'Sea & Sky', publisher_name: 'Blue',
  publish_date: '2024-02-29', subject_category: 'Art', subject_subcategory: 'Painting', binding_type: 'Paperback' };

async function api(t, query) {
  const server = createApp({ query }).listen(0, '127.0.0.1');
  t.after(() => server.close());
  await once(server, 'listening');
  return (path, data) => fetch(`http://127.0.0.1:${server.address().port}/api/bookmaster/${path}`,
    data && { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
}

test('passes all seven fields to the insert routine', async t => {
  let call;
  const request = await api(t, (...args) => { call = args; });
  assert.equal((await request('save', book)).status, 200);
  assert.deepEqual(call, ['CALL InsertBookInformation(?, ?, ?, ?, ?, ?, ?)', Object.values(book)]);
});

test('rejects missing fields, impossible dates, bad bindings and empty queries', async t => {
  const request = await api(t, () => assert.fail());
  for (const patch of [{ book_name: ' ' }, { publish_date: '2023-02-29' }, { binding_type: 'other' }]) {
    assert.equal((await request('save', { ...book, ...patch })).status, 400);
  }
  assert.equal((await request('search?search_keyword=%20')).status, 400);
});

test('binds the complete query and returns only the first result set', async t => {
  const request = await api(t, (sql, args) => {
    assert.equal(sql, 'CALL SearchBooksByKeyword(?)');
    assert.deepEqual(args, ['Sea & Sky']);
    return [[[{ BookName: book.book_name }], {}]];
  });
  assert.deepEqual(await (await request('search?search_keyword=Sea%20%26%20Sky')).json(),
    { books: [{ BookName: 'Sea & Sky' }] });
});

test('database errors do not disclose internals', async t => {
  const request = await api(t, () => { throw new Error('internal'); });
  const response = await request('search?search_keyword=sky');
  assert.equal(response.status, 500);
  assert.deepEqual(await response.json(), { error: 'Error searching books' });
});
