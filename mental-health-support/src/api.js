export async function api(path, options = {}) {
  const response = await fetch('/api' + path, {
    ...options,
    headers: options.body ? { 'Content-Type': 'application/json' } : undefined,
  })
  if (response.status === 204) return
  const result = await response.json().catch(() => null)
  if (!response.ok || result === null) {
    throw new Error(result?.error ?? 'SolaceHub is temporarily unavailable.')
  }
  return result
}
