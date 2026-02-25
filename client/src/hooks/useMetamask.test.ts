import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useMetamask } from './useMetamask';

describe('useMetamask', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should initialize with default state when MetaMask is not installed', () => {
    delete (window as any).ethereum;
    const { result } = renderHook(() => useMetamask());

    expect(result.current.isConnected).toBe(false);
    expect(result.current.account).toBeNull();
    expect(result.current.error).toBe('MetaMask não está instalado');
  });

  it('should validate Ethereum addresses correctly', () => {
    const validAddress = '0x1234567890123456789012345678901234567890';
    const invalidAddress = '0x123';

    expect(/^0x[a-fA-F0-9]{40}$/.test(validAddress)).toBe(true);
    expect(/^0x[a-fA-F0-9]{40}$/.test(invalidAddress)).toBe(false);
  });

  it('should validate transaction hashes correctly', () => {
    const validHash = '0x' + 'a'.repeat(64);
    const invalidHash = '0x' + 'a'.repeat(32);

    expect(/^0x[a-fA-F0-9]{64}$/.test(validHash)).toBe(true);
    expect(/^0x[a-fA-F0-9]{64}$/.test(invalidHash)).toBe(false);
  });
});
