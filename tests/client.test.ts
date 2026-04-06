import { EpistoClient } from '../src/client';

describe('EpistoClient', () => {
  const apiKey = 'test-api-key';
  let client: EpistoClient;

  beforeEach(() => {
    client = new EpistoClient({ apiKey });
  });

  it('should create an instance', () => {
    expect(client).toBeInstanceOf(EpistoClient);
  });

  // Add more tests as needed
});