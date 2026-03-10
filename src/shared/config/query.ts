export type QueryMap = Record<string, string>;

export function getAllQueryString(): QueryMap {
  const query = new URLSearchParams(window.location.search);

  if (window.location.hash.includes("?")) {
    const hashQuery = window.location.hash.split("?")[1];
    new URLSearchParams(hashQuery).forEach((value, key) => {
      query.set(key, value);
    });
  }

  return Object.fromEntries(query.entries());
}

