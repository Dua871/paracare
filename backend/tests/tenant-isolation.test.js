import assert from 'node:assert/strict';
import { randomBytes, randomUUID } from 'node:crypto';
import { once } from 'node:events';
import { after, before, test } from 'node:test';

const testDatabaseUrl = process.env.TEST_DATABASE_URL;
if (!testDatabaseUrl) {
  throw new Error('Set TEST_DATABASE_URL to a dedicated database whose name contains "test"');
}

const databaseName = decodeURIComponent(new URL(testDatabaseUrl).pathname.slice(1));
if (!/(^|[_-])test($|[_-])/i.test(databaseName)) {
  throw new Error(`Refusing to run tenant tests against non-test database "${databaseName}"`);
}

process.env.DATABASE_URL = testDatabaseUrl;
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = process.env.JWT_SECRET || randomBytes(32).toString('hex');
process.env.FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

const [{ default: app }, { default: prisma }] = await Promise.all([
  import('../src/server.js'),
  import('../src/config/database.js'),
]);

const runId = randomUUID();
const testEmails = [
  `tenant-a-${runId}@example.com`,
  `tenant-b-${runId}@example.com`,
];

let server;
let baseUrl;

before(async () => {
  await prisma.$connect();
  server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  if (server) {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }

  await prisma.professional.deleteMany({
    where: { email: { in: testEmails } },
  });
  await prisma.$disconnect();
});

const request = async (path, { token, method = 'GET', body } = {}) => {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  const response = await fetch(`${baseUrl}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  return { response, data: await response.json() };
};

const register = async (email, fullName) => {
  const { response, data } = await request('/api/auth/register', {
    method: 'POST',
    body: {
      fullName,
      email,
      password: 'TestPassword123!',
      phone: '20123456',
      specialty: 'Autre',
    },
  });

  assert.equal(response.status, 201, JSON.stringify(data));
  return data.data;
};

const createPatient = async (token, firstName, lastName) => {
  const { response, data } = await request('/api/patients', {
    token,
    method: 'POST',
    body: { firstName, lastName, phone: '20123456' },
  });

  assert.equal(response.status, 201, JSON.stringify(data));
  return data.data.patient;
};

const createAppointment = async (token, patientId, startAt) => {
  const { response, data } = await request('/api/appointments', {
    token,
    method: 'POST',
    body: {
      patientId,
      startAt: startAt.toISOString(),
      durationMinutes: 30,
      status: 'SCHEDULED',
    },
  });

  assert.equal(response.status, 201, JSON.stringify(data));
  return data.data.appointment;
};

test('a cabinet cannot read or change another cabinet’s patients or appointments', async () => {
  const accountA = await register(testEmails[0], 'Cabinet Test A');
  const accountB = await register(testEmails[1], 'Cabinet Test B');
  const patientA = await createPatient(accountA.token, 'Alice', 'Testa');
  const patientB = await createPatient(accountB.token, 'Benoit', 'Testb');

  const appointmentDate = new Date();
  appointmentDate.setDate(appointmentDate.getDate() + 2);
  appointmentDate.setHours(10, 0, 0, 0);
  const appointmentA = await createAppointment(accountA.token, patientA.id, appointmentDate);
  const appointmentB = await createAppointment(
    accountB.token,
    patientB.id,
    new Date(appointmentDate.getTime() + 60 * 60 * 1000),
  );

  const patientsA = await request('/api/patients', { token: accountA.token });
  const patientsB = await request('/api/patients', { token: accountB.token });
  assert.deepEqual(patientsA.data.data.patients.map(({ id }) => id), [patientA.id]);
  assert.deepEqual(patientsB.data.data.patients.map(({ id }) => id), [patientB.id]);

  const appointmentsA = await request('/api/appointments', { token: accountA.token });
  const appointmentsB = await request('/api/appointments', { token: accountB.token });
  assert.deepEqual(appointmentsA.data.data.appointments.map(({ id }) => id), [appointmentA.id]);
  assert.deepEqual(appointmentsB.data.data.appointments.map(({ id }) => id), [appointmentB.id]);

  const crossTenantRequests = [
    request(`/api/patients/${patientB.id}`, { token: accountA.token }),
    request(`/api/patients/${patientB.id}`, {
      token: accountA.token,
      method: 'PUT',
      body: { firstName: 'Modified' },
    }),
    request(`/api/patients/${patientB.id}`, { token: accountA.token, method: 'DELETE' }),
    request(`/api/appointments/${appointmentB.id}`, { token: accountA.token }),
    request(`/api/appointments/${appointmentB.id}`, {
      token: accountA.token,
      method: 'PUT',
      body: { note: 'Unauthorized change' },
    }),
    request(`/api/appointments/${appointmentB.id}/status`, {
      token: accountA.token,
      method: 'PATCH',
      body: { status: 'COMPLETED' },
    }),
    request(`/api/appointments/${appointmentB.id}`, { token: accountA.token, method: 'DELETE' }),
    request('/api/appointments', {
      token: accountA.token,
      method: 'POST',
      body: {
        patientId: patientB.id,
        startAt: new Date(appointmentDate.getTime() + 2 * 60 * 60 * 1000).toISOString(),
        durationMinutes: 30,
        status: 'SCHEDULED',
      },
    }),
  ];

  const results = await Promise.all(crossTenantRequests);
  for (const { response, data } of results) {
    assert.equal(response.status, 404, JSON.stringify(data));
  }

  const patientAfter = await request(`/api/patients/${patientB.id}`, { token: accountB.token });
  const appointmentAfter = await request(`/api/appointments/${appointmentB.id}`, {
    token: accountB.token,
  });
  assert.equal(patientAfter.data.data.patient.firstName, 'Benoit');
  assert.equal(appointmentAfter.data.data.appointment.status, 'SCHEDULED');

  const dashboardA = await request('/api/dashboard/stats', { token: accountA.token });
  const dashboardB = await request('/api/dashboard/stats', { token: accountB.token });
  assert.equal(dashboardA.data.data.overview.totalPatients, 1);
  assert.equal(dashboardA.data.data.overview.totalAppointments, 1);
  assert.equal(dashboardB.data.data.overview.totalPatients, 1);
  assert.equal(dashboardB.data.data.overview.totalAppointments, 1);
});
