// Returns the response body as an array. If the API failed (e.g. database unreachable)
// it returns [] so pages show empty data instead of crashing.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function jsonList(response: Response): Promise<any> {
  try {
    if (!response.ok) return [];
    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}
