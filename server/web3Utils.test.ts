import { describe, it, expect } from 'vitest';
import {
  isValidEthereumAddress,
  isValidTransactionHash,
  normalizeAddress,
  formatAddress,
  getExplorerUrl,
  getNetworkInfo,
  SUPPORTED_NETWORKS,
} from './web3Utils';

describe('Web3 Utilities', () => {
  describe('isValidEthereumAddress', () => {
    it('should validate correct Ethereum addresses', () => {
      const validAddress = '0x1234567890123456789012345678901234567890';
      expect(isValidEthereumAddress(validAddress)).toBe(true);
    });

    it('should reject invalid addresses', () => {
      expect(isValidEthereumAddress('0x123')).toBe(false);
      expect(isValidEthereumAddress('not_an_address')).toBe(false);
      expect(isValidEthereumAddress('')).toBe(false);
    });
  });

  describe('isValidTransactionHash', () => {
    it('should validate correct transaction hashes', () => {
      const validHash = '0x' + 'a'.repeat(64);
      expect(isValidTransactionHash(validHash)).toBe(true);
    });

    it('should reject invalid hashes', () => {
      expect(isValidTransactionHash('0x' + 'a'.repeat(32))).toBe(false);
      expect(isValidTransactionHash('not_a_hash')).toBe(false);
    });
  });

  describe('normalizeAddress', () => {
    it('should normalize addresses to lowercase', () => {
      const address = '0xABCDEF1234567890ABCDEF1234567890ABCDEF12';
      const normalized = normalizeAddress(address);
      expect(normalized).toBe(address.toLowerCase());
    });

    it('should throw error for invalid addresses', () => {
      expect(() => normalizeAddress('invalid')).toThrow();
    });
  });

  describe('formatAddress', () => {
    it('should format addresses correctly', () => {
      const address = '0x1234567890123456789012345678901234567890';
      const formatted = formatAddress(address);
      expect(formatted).toBe('0x1234...7890');
    });

    it('should return original for invalid addresses', () => {
      const invalid = 'not_an_address';
      expect(formatAddress(invalid)).toBe(invalid);
    });
  });

  describe('getExplorerUrl', () => {
    it('should generate correct explorer URLs', () => {
      const address = '0x1234567890123456789012345678901234567890';
      const url = getExplorerUrl('sepolia', 'address', address);
      expect(url).toContain('sepolia.etherscan.io');
      expect(url).toContain(address);
    });

    it('should support different transaction types', () => {
      const hash = '0x' + 'a'.repeat(64);
      const txUrl = getExplorerUrl('sepolia', 'tx', hash);
      const addressUrl = getExplorerUrl('sepolia', 'address', hash);
      
      expect(txUrl).toContain('/tx/');
      expect(addressUrl).toContain('/address/');
    });
  });

  describe('getNetworkInfo', () => {
    it('should return network information', () => {
      const info = getNetworkInfo('sepolia');
      expect(info).toBeDefined();
      expect(info?.name).toBe('Sepolia Testnet');
      expect(info?.isTestnet).toBe(true);
    });

    it('should return undefined for unknown networks', () => {
      const info = getNetworkInfo('unknown_network');
      expect(info).toBeUndefined();
    });
  });

  describe('SUPPORTED_NETWORKS', () => {
    it('should contain Sepolia testnet', () => {
      expect(SUPPORTED_NETWORKS['sepolia']).toBeDefined();
      expect(SUPPORTED_NETWORKS['sepolia'].chainId).toBe(11155111);
    });

    it('should contain Polygon mainnet', () => {
      expect(SUPPORTED_NETWORKS['polygon']).toBeDefined();
      expect(SUPPORTED_NETWORKS['polygon'].chainId).toBe(137);
    });
  });
});
