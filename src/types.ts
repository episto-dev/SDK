// Types for the EPISTO SDK

export interface EpistoClientOptions {
  apiKey: string;
  baseUrl?: string;
}

export interface Signal {
  id: string;
  sport: string;
  type: 'strong_buy' | 'lean' | 'hold' | 'fade';
  // Add other fields as needed
}

export interface Game {
  id: string;
  sport: string;
  // Add other fields
}

export interface AnalyticsSummary {
  winRate: number;
  pnl: number;
  totalSignals: number;
  // Add other fields
}

export interface AnalyticsBySport {
  [sport: string]: AnalyticsSummary;
}

export interface AnalyticsBySignalType {
  [type: string]: AnalyticsSummary;
}

export interface SignalFilters {
  sport?: string;
  type?: 'strong_buy' | 'lean' | 'hold' | 'fade';
  limit?: number;
}

export interface UpcomingFilters {
  sport?: string;
}
