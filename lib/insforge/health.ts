import { getInsforgeClient } from "./client";

export interface HealthCheck {
  status: string;
  checkedAt: string;
}

export async function getHealthCheck(): Promise<HealthCheck> {
  const insforge = getInsforgeClient();

  const { data, error } = await insforge.database
    .from("app_health")
    .select("status, checked_at")
    .order("checked_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error || !data) {
    throw new Error(
      `Failed to read InsForge health check: ${error?.message ?? "no data returned"}`,
    );
  }

  return { status: data.status, checkedAt: data.checked_at };
}
