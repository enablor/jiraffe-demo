// MOBL-58: retry the login request once before showing a timeout.
export async function login(fetchLogin) {
  try { return await fetchLogin(); }
  catch { return fetchLogin(); }
}
