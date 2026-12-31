import type { APIRequestContext, Page } from "@playwright/test";

const API = "http://localhost:8000/api";

export const email = process.env.E2E_EMAIL!;
export const password = process.env.E2E_PASSWORD!;

export const login = async (page: Page, userPassword = password) => {
  await page.goto("/sign-in");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password", { exact: true }).fill(userPassword);
  await page.getByRole("button", { name: "Login" }).click();
};

const getHeaders = async (request: APIRequestContext) => {
  const response = await request.post(`${API}/users/sign-in`, {
    data: { email, password },
  });
  const { token } = await response.json();

  return { Authorization: `Bearer ${token}` };
};

export const getIds = async (
  request: APIRequestContext,
  path: "budget" | "pots",
) => {
  const headers = await getHeaders(request);
  const response = await request.get(`${API}/${path}`, { headers });
  const items: { _id: string }[] = await response.json();

  return items.map((item) => item._id);
};

export const deleteNew = async (
  request: APIRequestContext,
  path: "budget" | "pots",
  oldIds: string[],
) => {
  const headers = await getHeaders(request);
  const ids = await getIds(request, path);

  for (const id of ids.filter((id) => !oldIds.includes(id))) {
    await request.delete(`${API}/${path}/${id}`, { headers });
  }
};
