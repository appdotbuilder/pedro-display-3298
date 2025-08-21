import { describe, expect, it } from 'bun:test';
import { getName } from '../handlers/get_name';
import { type NameResponse } from '../schema';

describe('getName', () => {
  it('should return the correct name', async () => {
    const result = await getName();
    
    expect(result).toBeDefined();
    expect(result.name).toEqual('Pedro');
  });

  it('should return a valid NameResponse object', async () => {
    const result = await getName();
    
    // Verify the structure matches NameResponse type
    expect(typeof result).toBe('object');
    expect(typeof result.name).toBe('string');
    expect(Object.keys(result)).toHaveLength(1);
    expect('name' in result).toBe(true);
  });

  it('should consistently return the same name', async () => {
    const result1 = await getName();
    const result2 = await getName();
    
    expect(result1.name).toEqual(result2.name);
    expect(result1).toEqual(result2);
  });

  it('should return a non-empty name', async () => {
    const result = await getName();
    
    expect(result.name).not.toBe('');
    expect(result.name.length).toBeGreaterThan(0);
  });

  it('should handle the async nature correctly', async () => {
    // Test that the function is properly async and returns a Promise
    const resultPromise = getName();
    expect(resultPromise).toBeInstanceOf(Promise);
    
    const result = await resultPromise;
    expect(result.name).toEqual('Pedro');
  });
});