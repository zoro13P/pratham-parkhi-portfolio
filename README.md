# Blockchain-Based Secured Voting System

A beginner-friendly academic demo of a voting system using a Solidity smart contract and Hardhat.

## What this project demonstrates

- An election administrator can add candidates before voting starts.
- The administrator can start and end the election.
- Each wallet address can vote only once.
- Votes are recorded on-chain and candidate totals can be queried.
- The contract emits events when a vote is cast.

> **Academic/demo project:** This is a learning prototype, not a production election system. It does not provide voter identity verification, ballot secrecy, coercion resistance, or protection against compromised devices. Wallet addresses are pseudonymous, not verified people. Do not use it for real elections.

## Technology

- Solidity `0.8.24`
- Hardhat
- JavaScript tests
- ethers.js (through Hardhat toolbox)

## Requirements

- Node.js 18 or later
- npm

## Setup

```bash
npm install
```

## Compile

```bash
npx hardhat compile
```

## Run tests

```bash
npx hardhat test
```

## Deploy to a local Hardhat network

Terminal 1:

```bash
npx hardhat node
```

Terminal 2:

```bash
npx hardhat run scripts/deploy.js --network localhost
```

The deployment script prints the deployed contract address.

## Main contract functions

| Function | Who can call it | Purpose |
|---|---|---|
| `addCandidate(name)` | Admin, before election | Add a candidate |
| `startElection()` | Admin | Start voting |
| `vote(candidateId)` | Any wallet, during election | Cast one vote |
| `endElection()` | Admin | End voting |
| `getCandidate(id)` | Anyone | Read candidate details |
| `getCandidateCount()` | Anyone | Read number of candidates |

## Project structure

```text
blockchain-secured-voting/
├── contracts/
│   └── VotingSystem.sol
├── scripts/
│   └── deploy.js
├── test/
│   └── VotingSystem.test.js
├── hardhat.config.js
├── package.json
└── README.md
```

## Important limitations and possible improvements

1. Add a trusted voter-registration process before allowing wallets to vote.
2. Use privacy-preserving cryptography if ballot secrecy is required.
3. Add independent security audits and threat modelling.
4. Consider gas costs, chain congestion, and recovery procedures.
5. Test against malicious users and edge cases before any real deployment.

## Author

Pratham Parkhi
