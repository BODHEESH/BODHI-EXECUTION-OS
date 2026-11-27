// Returns the response body as an array. If the API failed (e.g. database unreachable)
// it returns [] so pages show empty data instead of crashing.
export async function jsonList<T = any>(response: Response): Promise<T[]> {
  try {
    if (!response.ok) return [];
    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}
