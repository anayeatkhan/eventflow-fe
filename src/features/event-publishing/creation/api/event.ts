import { apiClient as getApiClient } from "@/lib/api/client";

import {
  CreateEventRequest,
  CreateEventResponse,
  UpdateEventRequest,
  UpdateEventResponse,
} from "../schema/event";

const API_BASE = "/events";

/**
 * Create a new event
 * @param data - Complete event form data
 * @returns Promise with created event response
 */
export const createEvent = async (
  data: CreateEventRequest,
): Promise<CreateEventResponse> => {
  const apiClient = await getApiClient();
  const response = await apiClient.post<CreateEventResponse>(
    `${API_BASE}`,
    data,
  );
  return response.data;
};

/**
 * Update an existing event
 * @param data - Update event request with id
 * @returns Promise with updated event response
 */
export const updateEvent = async (
  data: UpdateEventRequest,
): Promise<UpdateEventResponse> => {
  const apiClient = await getApiClient();
  const { id, ...updateData } = data;
  const response = await apiClient.patch<UpdateEventResponse>(
    `${API_BASE}/${id}`,
    updateData,
  );
  return response.data;
};

/**
 * Publish an event (change status from draft to published)
 * @param eventId - The event ID to publish
 * @returns Promise with updated event response
 */
export const publishEvent = async (
  eventId: string,
): Promise<UpdateEventResponse> => {
  const apiClient = await getApiClient();
  const response = await apiClient.post<UpdateEventResponse>(
    `${API_BASE}/${eventId}/publish`,
  );
  return response.data;
};

/**
 * Get event details by ID
 * @param eventId - The event ID
 * @returns Promise with event data
 */
export const getEvent = async (
  eventId: string,
): Promise<CreateEventResponse> => {
  const apiClient = await getApiClient();
  const response = await apiClient.get<CreateEventResponse>(
    `${API_BASE}/${eventId}`,
  );
  return response.data;
};

/**
 * Save event as draft
 * @param data - Partial event data
 * @returns Promise with saved event response
 */
export const saveDraft = async (
  data: Partial<CreateEventRequest>,
): Promise<CreateEventResponse> => {
  const apiClient = await getApiClient();
  const response = await apiClient.post<CreateEventResponse>(
    `${API_BASE}/draft`,
    data,
  );
  return response.data;
};
