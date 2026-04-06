import axios, { AxiosInstance } from 'axios';
import {
  EpistoClientOptions,
  Signal,
  Game,
  AnalyticsSummary,
  AnalyticsBySport,
  AnalyticsBySignalType,
  SignalFilters,
  UpcomingFilters,
} from './types';

export class EpistoClient {
  private api: AxiosInstance;

  constructor(options: EpistoClientOptions) {
    this.api = axios.create({
      baseURL: options.baseUrl || 'https://api.episto.xyz', // Placeholder URL
      headers: {
        Authorization: `Bearer ${options.apiKey}`,
        'Content-Type': 'application/json',
      },
    });
  }

  signals = {
    list: async (filters?: SignalFilters): Promise<Signal[]> => {
      const response = await this.api.get('/signals', { params: filters });
      return response.data;
    },

    get: async (id: string): Promise<Signal> => {
      const response = await this.api.get(`/signals/${id}`);
      return response.data;
    },

    live: async (): Promise<Signal[]> => {
      const response = await this.api.get('/signals/live');
      return response.data;
    },
  };

  analytics = {
    summary: async (): Promise<AnalyticsSummary> => {
      const response = await this.api.get('/analytics/summary');
      return response.data;
    },

    bySport: async (): Promise<AnalyticsBySport> => {
      const response = await this.api.get('/analytics/by-sport');
      return response.data;
    },

    bySignalType: async (): Promise<AnalyticsBySignalType> => {
      const response = await this.api.get('/analytics/by-signal-type');
      return response.data;
    },
  };

  upcoming = {
    list: async (filters?: UpcomingFilters): Promise<Game[]> => {
      const response = await this.api.get('/upcoming', { params: filters });
      return response.data;
    },
  };
}
