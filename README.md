# Hardhat Project

This project demonstrates a basic Hardhat use case. It comes with a sample contract, a test for that contract, and a script that deploys that contract.

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Compile contracts:
```bash
npm run compile
```

3. Run tests:
```bash
npm run test
```

4. Deploy to local Hardhat network:
```bash
npm run node
# In another terminal:
npm run deploy
```

## Project Structure

- `contracts/` - Solidity smart contracts
- `scripts/` - Deployment and utility scripts
- `test/` - Test files
- `hardhat.config.js` - Hardhat configuration

## Example Contract

The `Lock.sol` contract is a simple time-locked wallet that:
- Accepts ETH deposits
- Locks funds until a specified unlock time
- Allows the owner to withdraw after the unlock time
