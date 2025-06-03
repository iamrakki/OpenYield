# OpenYield Smart Contracts

## Overview

OpenYield is a decentralized finance protocol that turns future invoice payments into sustainable public goods funding. The protocol consists of 6 main smart contracts that work together to provide instant grants to businesses while generating yield for investors and funding public goods.

## Architecture

### Core Contracts

1. **OpenYieldCore.sol** - Main contract managing invoice commitments as NFTs
2. **YieldRouter.sol** - Routes yield distribution between investors, public goods, and protocol fees
3. **GrantDistributor.sol** - Manages instant grant distribution and reputation system

### Vault Adapters

4. **AaveVaultAdapter.sol** - ERC-4626 compliant adapter for Aave v3 integration
5. **MorphoVaultAdapter.sol** - ERC-4626 compliant adapter for Morpho Blue integration

### Public Goods Integration

6. **OctantDonationModule.sol** - Manages automatic donations to Octant v2 public goods projects

## Key Features

### Invoice Commitment System
- Businesses submit invoice details and receive 3% instant grants
- 10% collateral requirement in USDC
- ERC-721 NFTs represent invoice commitments
- Reputation system for trustworthy businesses

### Yield Generation
- Integration with Aave v3 (6.5% APY target)
- Integration with Morpho Blue (8.2% APY target)
- ERC-4626 standard compliance
- Automatic yield optimization

### Public Goods Funding
- 25% of all yield automatically routed to Octant
- Transparent tracking of donations
- Epoch-based donation distribution

### Risk Management
- Pausable contracts for emergency situations
- Reentrancy guards on all external functions
- Role-based access control
- Collateral liquidation after 120 days default

## Contract Details

### OpenYieldCore

**Purpose**: Manages invoice commitments and instant grants

**Key Functions**:
- `commitInvoice()` - Create new invoice commitment
- `depositCollateral()` - Deposit 10% collateral
- `settleInvoice()` - Mark invoice as paid
- `markDefaulted()` - Handle defaulted invoices

**Events**:
- `InvoiceCommitted` - New invoice commitment created
- `GrantDistributed` - Instant grant distributed
- `InvoiceSettled` - Invoice successfully settled

### YieldRouter

**Purpose**: Routes yield distribution across the protocol

**Key Functions**:
- `calculateAndDistributeYield()` - Process vault yield
- `calculateInvoiceYield()` - Calculate specific invoice yield
- `processInvoiceSettlementYield()` - Distribute yield on settlement

**Distribution**:
- 70% to investors
- 25% to public goods (Octant)
- 5% to protocol

### GrantDistributor

**Purpose**: Manages grants and business reputation

**Key Functions**:
- `distributeGrant()` - Distribute instant grants
- `updateReputationOnSettlement()` - Update business reputation
- `fundGrantPool()` - Add funds to grant pool

**Reputation System**:
- New businesses: $1,000 max grant
- Bronze (100+ rep): $2,500 max grant
- Silver (500+ rep): $5,000 max grant
- Gold (1000+ rep): $10,000 max grant
- Platinum (2000+ rep): $25,000 max grant
- Diamond (5000+ rep): $50,000 max grant

### AaveVaultAdapter & MorphoVaultAdapter

**Purpose**: ERC-4626 compliant vault adapters

**Key Functions**:
- `deposit()` - Deposit assets into vault
- `withdraw()` - Withdraw assets from vault
- `collectYield()` - Collect generated yield

**Features**:
- Standard ERC-4626 interface
- Automatic yield compounding
- Emergency withdrawal with penalty
- Performance fee tracking

### OctantDonationModule

**Purpose**: Manage public goods donations

**Key Functions**:
- `donateYield()` - Donate yield to Octant
- `manualDonate()` - Manual donation function
- `advanceEpoch()` - Move to next epoch

**Features**:
- Automatic epoch management
- Minimum donation thresholds
- Transparent donation tracking
- Emergency withdrawal capabilities

## Installation and Setup

### Prerequisites

- Foundry installed
- Node.js 18+
- Git

### Installation

```bash
git clone <repository-url>
cd OpenYield-Contract
forge install
```

### Environment Variables

Create a `.env` file with:

```bash
PRIVATE_KEY=your_private_key
RPC_URL=https://sepolia.base.org
ETHERSCAN_API_KEY=your_etherscan_api_key
```

### Dependencies

```bash
forge install openzeppelin/openzeppelin-contracts --no-commit
forge install aave/aave-v3-core --no-commit
forge install morpho-dao/morpho-blue --no-commit
```

## Testing

### Run All Tests

```bash
forge test
```

### Run Specific Test

```bash
forge test --match-test testCommitInvoice
```

### Gas Reports

```bash
forge test --gas-report
```

### Coverage

```bash
forge coverage
```

## Deployment

### Deploy to Testnet

```bash
# Deploy to Base Sepolia
forge script script/DeployOpenYield.s.sol:DeployOpenYield --rpc-url $RPC_URL --private-key $PRIVATE_KEY --broadcast

# Verify contracts
forge verify-contract <contract_address> <contract_name> --chain-id 84532 --etherscan-api-key $ETHERSCAN_API_KEY
```

### Deploy to Mainnet

```bash
# Deploy to Base Mainnet
forge script script/DeployOpenYield.s.sol:DeployOpenYieldMainnet --rpc-url $MAINNET_RPC_URL --private-key $PRIVATE_KEY --broadcast

# Verify contracts
forge verify-contract <contract_address> <contract_name> --chain-id 8453 --etherscan-api-key $ETHERSCAN_API_KEY
```

### Post-Deployment Setup

```bash
# Setup contracts after deployment
forge script script/DeployOpenYield.s.sol:SetupContracts --rpc-url $RPC_URL --private-key $PRIVATE_KEY --broadcast

# Verify ownership
forge script script/DeployOpenYield.s.sol:VerifyContracts --rpc-url $RPC_URL --private-key $PRIVATE_KEY --broadcast
```

## Configuration

### Testnet Configuration (Base Sepolia)

**Network Information:**
- **Chain ID**: 84532
- **RPC URL**: https://sepolia.base.org
- **Block Explorer**: https://sepolia.basescan.org

**External Protocols:**
- **USDC**: `0x036CbD53842c5426634e7929541eC2318f3dCF7e`
- **Aave v3 Pool**: `0x07eA79F68B2B3df564D0A34F8e19D9B1e339814b`
- **Aave aUSDC**: `0x4e65fE4DbA92790696d040ac24Aa414708F5c0AB`

**Deployed OpenYield Contracts (November 9, 2024):**
- **OpenYieldCore**: `0xE60dcA6869F072413557769bDFd4e30ceFa6997f` ([View on BaseScan](https://sepolia.basescan.org/address/0xE60dcA6869F072413557769bDFd4e30ceFa6997f))
- **AaveVaultAdapter**: `0xCE62F26dCAc5Cfc9C1ac03888Dc6D4D1e2e47905` ([View on BaseScan](https://sepolia.basescan.org/address/0xCE62F26dCAc5Cfc9C1ac03888Dc6D4D1e2e47905))
- **MorphoVaultAdapter**: `0x16dea7eE228c0781938E6869c07ceb2EEA7bd564` ([View on BaseScan](https://sepolia.basescan.org/address/0x16dea7eE228c0781938E6869c07ceb2EEA7bd564))
- **YieldRouter**: `0x124d8F59748860cdD851fB176c7630dD71016e89` ([View on BaseScan](https://sepolia.basescan.org/address/0x124d8F59748860cdD851fB176c7630dD71016e89))
- **OctantDonationModule**: `0xEDc5CeE824215cbeEBC73e508558a955cdD75F00` ([View on BaseScan](https://sepolia.basescan.org/address/0xEDc5CeE824215cbeEBC73e508558a955cdD75F00))
- **MockOctantDeposits**: `0x480d28E02b449086efA3f01E2EdA4A4EAE99C3e6` (Testnet Only)
- **MockMetaMorpho**: `0x7deB84aAe25A2168782E6c8C0CF30714cbaaA025` (Testnet Only)

### Mainnet Configuration (Base)

**Network Information:**
- **Chain ID**: 8453
- **RPC URL**: https://mainnet.base.org
- **Block Explorer**: https://basescan.org

**External Protocols (Base Mainnet):**
- **USDC**: `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
- **Aave v3 Pool**: `0x6Ae43d3271ff6888e7Fc43Fd7321a6Df9b3c72f7`

**Note**: OpenYield Protocol is currently deployed on Base Sepolia testnet only. Mainnet deployment planned for future release.

## Security Considerations

### Audit Checklist

- [ ] All external functions protected by access controls
- [ ] Reentrancy guards implemented on critical functions
- [ ] Pausable functions for emergency situations
- [ ] Proper input validation on all functions
- [ ] Integer overflow/underflow protection
- [ ] SafeERC20 usage for token transfers
- [ ] Event emission for all state changes

### Security Features

1. **Access Control**: Role-based permissions for sensitive operations
2. **Pausability**: All contracts can be paused in emergencies
3. **Reentrancy Protection**: Critical functions protected against reentrancy
4. **Emergency Withdrawals**: Owner can withdraw funds in emergency situations
5. **Input Validation**: Comprehensive validation on all user inputs

### Risk Mitigation

1. **Collateral Requirements**: 10% collateral ensures business commitment
2. **Default Handling**: 120-day default period with collateral liquidation
3. **Yield Limits**: Maximum grant amounts to limit exposure
4. **Reputation System**: Rewards good behavior, penalizes defaults

## API Integration

### Frontend Integration

```typescript
// Example frontend integration
const OpenYieldCore = new ethers.Contract(
  OpenYield_CORE_ADDRESS,
  OpenYieldCoreABI,
  signer
);

// Commit invoice
const tx = await OpenYieldCore.commitInvoice(
  businessAddress,
  customerName,
  invoiceAmount,
  dueDate,
  ipfsHash
);
```

### Required Data from Frontend

1. **Invoice Information**:
   - Customer name
   - Invoice amount (USD, 6 decimals)
   - Due date (Unix timestamp)
   - IPFS hash of invoice PDF

2. **Business Information**:
   - Business wallet address
   - USDC balance for collateral

3. **Investor Information**:
   - Investment amount
   - Preferred vault (Aave or Morpho)

## Monitoring and Analytics

### Key Metrics to Track

1. **Invoice Metrics**:
   - Total invoice commitments
   - Settlement rate
   - Default rate
   - Average invoice amount

2. **Grant Metrics**:
   - Total grants distributed
   - Grant pool utilization
   - Average grant size
   - Reputation distribution

3. **Yield Metrics**:
   - Total yield generated
   - APY across vaults
   - Public goods donations
   - Protocol fees collected

### Event Monitoring

Monitor these key events:
- `InvoiceCommitted`
- `GrantDistributed`
- `YieldDistributed`
- `DonationMade`

## Upgrade Strategy

The protocol uses a modular architecture that allows for individual contract upgrades without affecting the entire system. Key considerations:

1. **Storage Layout**: Ensure storage compatibility when upgrading
2. **Proxy Pattern**: Consider using UUPS for upgradeable contracts
3. **Governance**: Implement governance for protocol upgrades
4. **Timelocks**: Add timelocks for critical changes

## Support and Documentation

- **Documentation**: `/docs` directory for detailed API documentation
- **Examples**: `/examples` directory for integration examples
- **Issues**: Report issues via GitHub Issues
- **Discord**: Community support via Discord

## License

MIT License - see LICENSE file for details.

## Acknowledgments

- OpenZeppelin for secure contract libraries
- Aave for yield generation protocol
- Morpho for optimized yield strategies
- Octant for public goods funding infrastructure