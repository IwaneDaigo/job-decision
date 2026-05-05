const API_PREFIX: "/api" = "/api";

export function apiPath(path: string): string {
  return `${API_PREFIX}${path}`;
}
