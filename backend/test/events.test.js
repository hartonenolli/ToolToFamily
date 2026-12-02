const path = require('path');

process.env.EVENTS_FILE = path.join(__dirname, 'testevents.json');

const request = require('supertest');
const fs = require('fs');
const app = require('../index');

describe('GET /api/events', () => {
  test('returns all events', async () => {
    const testEvents = JSON.parse(
      fs.readFileSync(
        path.join(__dirname, 'testevents.json'),
        'utf-8'
      )
    );

    const response = await request(app)
      .get('/api/events')
      .expect(200);

    expect(response.body).toEqual(testEvents);
  });
});