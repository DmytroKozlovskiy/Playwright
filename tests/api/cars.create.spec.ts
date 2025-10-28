import { test, expect, APIRequestContext, request } from '@playwright/test';

async function newCtx(): Promise<APIRequestContext> {
  return await request.newContext({
    baseURL: process.env.BASE_URL,
    httpCredentials: {
      username: process.env.HTTP_USER!,
      password: process.env.HTTP_PASSWORD!,
    },
    extraHTTPHeaders: {
      'Content-Type': 'application/json',
    },
  });
}

async function apiLogin(ctx: APIRequestContext) {
  const res = await ctx.post('/api/auth/signin', {
    data: {
      email: process.env.QA_EMAIL!,
      password: process.env.QA_PASSWORD!,
      remember: true,
    },
  });
  expect(res.status(), await res.text()).toBe(200);
}


async function getAnyBrandAndModel(ctx: APIRequestContext) {
  const brandsRes = await ctx.get('/api/cars/brands');
  expect(brandsRes.ok(), await brandsRes.text()).toBeTruthy();
  const brandsBody = await brandsRes.json() as any;
  const brands = brandsBody.data || [];
  expect(brands.length).toBeGreaterThan(0);
  const brandId = brands[0].id;
  const modelsRes = await ctx.get(`/api/cars/models?carBrandId=${brandId}`);
  expect(modelsRes.ok(), await modelsRes.text()).toBeTruthy();
  const modelsBody = await modelsRes.json() as any;
  const models = modelsBody.data || [];
  expect(models.length).toBeGreaterThan(0);
  const modelId = models[0].id;
  return { brandId, modelId };
}


test.describe('POST /api/cars', () => {
  let ctx: APIRequestContext;

  test.beforeAll(async () => {
    ctx = await newCtx();
    await apiLogin(ctx);
  });

  test.afterAll(async () => {
    await ctx.dispose();
  });


  test('creates a car successfully', async () => {
    const { brandId, modelId } = await getAnyBrandAndModel(ctx);
    const createRes = await ctx.post('/api/cars', {
      data: {
        carBrandId: brandId,
        carModelId: modelId,
        mileage: 12345,
      },
    });

    expect([200, 201]).toContain(createRes.status());
    const body = await createRes.json() as any;
    expect(body.data?.id).toBeTruthy();
    expect(body.data?.mileage).toBe(12345);
    const id = body.data?.id
    const delRes = await ctx.delete(`/api/cars/${id}`);
    expect(delRes.ok(), await delRes.text()).toBeTruthy();
  });

  test('fails with 400/404 when brand does not exist', async ({ request }) => {
    const res = await request.post('/api/cars', {
      data: {
        carBrandId: 999_999,
        carModelId: 999_999,
        mileage: 123,
      },
    });

    const status = res.status();
    expect([400, 404]).toContain(status);
    let message = '';
    try {
      const json = await res.json();
      message = (json?.message ?? json?.error ?? json?.status ?? '').toString();
    } catch {
      message = (await res.text()).toString();
    }
    expect(message.toLowerCase()).toMatch(/brand|model|not\s*found|invalid|bad\s*request/);
  });

  test('fails with 400/422 when payload is invalid (missing/invalid mileage)', async () => {
    const { brandId, modelId } = await getAnyBrandAndModel(ctx);
    const res = await ctx.post('/api/cars', {
      data: {
        carBrandId: brandId,
        carModelId: modelId,
        mileage: -5,
      },
    });
    expect([400, 422]).toContain(res.status());
    let msg = '';
    try {
      const body = await res.json();
      msg = String(body?.message ?? body?.error ?? '');
    } catch {
      msg = await res.text();
    }
    if (msg) {
      expect(msg.toLowerCase()).toMatch(/mile|invalid|required/);
    }
  });
});
