// Demo: keeps the wiki index in sync after a page is saved.
export async function refreshIndex(pageId: string): Promise<void> {
  const res = await fetch(`/api/index/${encodeURIComponent(pageId)}`, { method: "POST" });
  if (!res.ok) {
    throw new Error(`index refresh failed: ${res.status}`);
  }
}

export function onPageSaved(pageId: string): void {
  refreshIndex(pageId);
}
