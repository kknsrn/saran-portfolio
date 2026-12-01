import request from 'supertest';
import { setupDB, clearDB, teardownDB } from './setup.js';

let app;
let seedProjects;

beforeAll(async () => {
  await setupDB();
  process.env.ADMIN_KEY = 'super-secret-admin-key';
  app = (await import('../src/app.js')).default;
  ({ seedProjects } = await import('../src/utils/seed.js'));
});
afterEach(clearDB);
afterAll(teardownDB);

const msg = { name: 'Recruiter', email: 'hr@company.com', subject: 'Role', message: 'We would love to talk to you about a role.' };

describe('Portfolio API', () => {
  it('returns projects in order, and seeding is idempotent', async () => {
    await seedProjects();
    await seedProjects();
    const res = await request(app).get('/api/projects');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(5);
    expect(res.body[0].slug).toBe('shopsphere');
  });

  it('accepts a valid contact message', async () => {
    const res = await request(app).post('/api/contact').send(msg);
    expect(res.status).toBe(201);
  });

  it('validates contact input', async () => {
    const res = await request(app).post('/api/contact').send({ ...msg, email: 'nope', message: 'hi' });
    expect(res.status).toBe(400);
  });

  it('rejects bots that fill the honeypot', async () => {
    const res = await request(app).post('/api/contact').send({ ...msg, website: 'http://spam.com' });
    expect(res.status).toBe(400);
  });

  it('protects messages with the admin key', async () => {
    await request(app).post('/api/contact').send(msg);
    expect((await request(app).get('/api/messages')).status).toBe(401);
    expect((await request(app).get('/api/messages').set('Authorization', 'Bearer wrong')).status).toBe(401);
    const ok = await request(app).get('/api/messages').set('Authorization', 'Bearer super-secret-admin-key');
    expect(ok.status).toBe(200);
    expect(ok.body[0].email).toBe('hr@company.com');
  });
});
