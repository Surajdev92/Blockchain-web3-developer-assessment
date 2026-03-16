'use strict';

// In-memory chain state for assessment (no real blockchain)
const state = {
  blocks: [],
  wallets: new Map(), // address -> { balance, nonce }
  contractStorage: new Map() // contractAddress -> { balance, owner, ... }
};

function getWallet(address) {
  return state.wallets.get(address.toLowerCase());
}

function setWallet(address, data) {
  state.wallets.set(address.toLowerCase(), data);
  return state.wallets.get(address.toLowerCase());
}

function getContract(address) {
  return state.contractStorage.get(address.toLowerCase());
}

function setContract(address, data) {
  state.contractStorage.set(address.toLowerCase(), data);
  return state.contractStorage.get(address.toLowerCase());
}

// Seed initial data (multiple blocks so "latest N" returns the last N, not the first N)
function seed() {
  setWallet('0xabc', { balance: 1000n, nonce: 0 });
  setWallet('0xdef', { balance: 500n, nonce: 0 });
  setContract('0xcontract1', { balance: 0n, owner: '0xabc', name: 'TokenVault' });
  const now = Date.now();
  for (let i = 1; i <= 10; i++) {
    state.blocks.push({
      number: i,
      hash: `0xblock${i}`,
      timestamp: now - (10 - i) * 60_000 // older blocks further in the past
    });
  }
}

seed();

module.exports = {
  state,
  getWallet,
  setWallet,
  getContract,
  setContract
};
