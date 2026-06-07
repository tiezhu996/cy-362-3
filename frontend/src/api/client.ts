import { API_BASE_URL } from "../constants/app";
import type { OverviewResponse, DmResponse, Dm, Schedule, AvailableDm } from "../types";

export async function fetchOverview(): Promise<OverviewResponse> {
  const response = await fetch(`${API_BASE_URL}/overview`, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`Overview request failed: ${response.status}`);
  }

  return response.json() as Promise<OverviewResponse>;
}

export async function fetchDmData(): Promise<DmResponse> {
  const response = await fetch(`${API_BASE_URL}/dm`, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`DM data request failed: ${response.status}`);
  }

  return response.json() as Promise<DmResponse>;
}

export async function fetchAvailableDms(
  date: string,
  startTime: string,
  endTime: string,
  scriptId?: number
): Promise<AvailableDm[]> {
  const params = new URLSearchParams({
    date,
    startTime,
    endTime,
  });
  if (scriptId) {
    params.append("scriptId", String(scriptId));
  }

  const response = await fetch(`${API_BASE_URL}/dm/available?${params}`, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`Available DMs request failed: ${response.status}`);
  }

  return response.json() as Promise<AvailableDm[]>;
}

export async function saveDm(dm: Partial<Dm>): Promise<Dm> {
  const response = await fetch(`${API_BASE_URL}/dm`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(dm),
  });

  if (!response.ok) {
    throw new Error(`Save DM request failed: ${response.status}`);
  }

  return response.json() as Promise<Dm>;
}

export async function deleteDm(dmId: number): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/dm/${dmId}`, {
    method: "DELETE",
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`Delete DM request failed: ${response.status}`);
  }
}

export async function createSchedule(schedule: Partial<Schedule>): Promise<Schedule> {
  const response = await fetch(`${API_BASE_URL}/dm/schedule`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(schedule),
  });

  if (!response.ok) {
    throw new Error(`Create schedule request failed: ${response.status}`);
  }

  return response.json() as Promise<Schedule>;
}
