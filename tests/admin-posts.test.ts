import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { adminPostsPageSize, listAdminPosts, type AdminPostRow } from "../lib/admin-posts";

type QueryCall = {
  table: string;
  columns: string;
  orders: { column: string; ascending: boolean }[];
  from: number;
  to: number;
};

function post(index: number, overrides: Partial<AdminPostRow> = {}): AdminPostRow {
  return {
    id: `id-${String(index).padStart(4, "0")}`,
    slug: `yazi-${index}`,
    title: `Yazı ${index}`,
    published: index % 2 === 0,
    published_at: index % 2 === 0 ? "2026-01-01T00:00:00Z" : null,
    updated_at: `2026-12-${String((index % 28) + 1).padStart(2, "0")}T00:00:00Z`,
    ...overrides,
  };
}

function fakeClient(pages: Array<{ data: AdminPostRow[] | null; error: { message: string } | null }>) {
  const calls: QueryCall[] = [];

  const client = {
    from(table: "posts") {
      return {
        select(columns: string) {
          const orders: { column: string; ascending: boolean }[] = [];
          const builder = {
            order(column: string, options: { ascending: boolean }) {
              orders.push({ column, ascending: options.ascending });
              return builder;
            },
            range(from: number, to: number) {
              calls.push({ table, columns, orders: [...orders], from, to });
              const page = pages[calls.length - 1] ?? { data: [], error: null };
              return Promise.resolve(page);
            },
          };
          return builder;
        },
      };
    },
  };

  return { client, calls };
}

describe("listAdminPosts", () => {
  it("reads every page, including published posts and drafts", async () => {
    const first = Array.from({ length: adminPostsPageSize }, (_, index) => post(index));
    const second = [post(adminPostsPageSize, { published: false, published_at: null }), post(adminPostsPageSize + 1)];
    const { client, calls } = fakeClient([
      { data: first, error: null },
      { data: second, error: null },
    ]);

    const { data, error } = await listAdminPosts(client);

    assert.equal(error, null);
    assert.equal(data?.length, adminPostsPageSize + 2);
    assert.deepEqual(
      data?.map((row) => row.id),
      [...first, ...second].map((row) => row.id),
    );
    assert.equal(data?.some((row) => row.published), true);
    assert.equal(data?.some((row) => !row.published), true);
    assert.deepEqual(
      calls.map((call) => [call.from, call.to]),
      [
        [0, adminPostsPageSize - 1],
        [adminPostsPageSize, adminPostsPageSize * 2 - 1],
      ],
    );
    for (const call of calls) {
      assert.equal(call.table, "posts");
      assert.equal(call.columns, "id, slug, title, published, published_at, updated_at");
      assert.deepEqual(call.orders, [
        { column: "updated_at", ascending: false },
        { column: "id", ascending: true },
      ]);
    }
  });

  it("asks for the next page when a page is exactly the response cap", async () => {
    const first = Array.from({ length: adminPostsPageSize }, (_, index) => post(index));
    const { client, calls } = fakeClient([
      { data: first, error: null },
      { data: [], error: null },
    ]);

    const { data, error } = await listAdminPosts(client);

    assert.equal(error, null);
    assert.equal(data?.length, adminPostsPageSize);
    assert.equal(calls.length, 2);
  });

  it("returns the error when a later page fails", async () => {
    const first = Array.from({ length: adminPostsPageSize }, (_, index) => post(index));
    const { client, calls } = fakeClient([
      { data: first, error: null },
      { data: null, error: { message: "range failed" } },
    ]);

    const { data, error } = await listAdminPosts(client);

    assert.equal(data, null);
    assert.equal(error?.message, "range failed");
    assert.equal(calls.length, 2);
  });

  it("returns the error when the first page fails", async () => {
    const { client } = fakeClient([{ data: null, error: { message: "unavailable" } }]);

    const { data, error } = await listAdminPosts(client);

    assert.equal(data, null);
    assert.equal(error?.message, "unavailable");
  });

  it("returns an empty list when there are no posts", async () => {
    const { client, calls } = fakeClient([{ data: [], error: null }]);

    const { data, error } = await listAdminPosts(client);

    assert.equal(error, null);
    assert.deepEqual(data, []);
    assert.equal(calls.length, 1);
  });
});
