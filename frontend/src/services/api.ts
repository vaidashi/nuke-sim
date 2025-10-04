import type { Reaction, ReactionSummary, ApiError } from '@/lib/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
const TIMEOUT_MS = 5000;

class ApiClient {
  private async fetchWithTimeout(url: string, options: RequestInit = {}): Promise<Response> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      });
      clearTimeout(timeout);
      return response;
    } catch (error) {
      clearTimeout(timeout);
      throw error;
    }
  }

  async listReactions(): Promise<ReactionSummary[]> {
    try {
      const response = await this.fetchWithTimeout(`${API_URL}/api/v1/reactions`);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to list reactions:', error);
      throw new Error('Unable to fetch reaction list. Please check your connection.');
    }
  }

  async getReaction(id: string): Promise<Reaction> {
    try {
      const response = await this.fetchWithTimeout(`${API_URL}/api/v1/reactions/${id}`);

      if (response.status === 404) {
        const errorData: ApiError = await response.json();
        throw new Error(errorData.error);
      }

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to get reaction:', error);
      throw error;
    }
  }
}

export const apiClient = new ApiClient();
