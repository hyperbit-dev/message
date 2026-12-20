# @hyperbitjs/message

![Hyperbit Message Banner](https://github.com/hyperbit-dev/message/raw/master/media/repo-banner.png)

# Hyperbit - Message

JavaScript functions for signing and verifying messages.

## Installation

```bash
npm install @hyperbitjs/message
```

## Usage

### Sign a message using a private key

```javascript
import { rvn } from '@hyperbitjs/chains';
import { sign } from '@hyperbitjs/message';

// Wallet Import Format (WIF) format
const privateKey =
  '963523425d5de8ad42320df7ec9ba0e7f15783914da16e0aff93df20c7b668fb';
const message = 'This is an example of a signed message.';

const signature = sign({ message, privateKey, network: rvn.mainnet });
// Expected Result: IIHJVUBhHEnGXun89PyIyoua265DKhACWFxG3LRAJTz+S03huR+vIaWhgJPYDoxAlS/EFN7nqydAfP6n+UBDvdY=
```

### Sign a message using a private key WIF

```javascript
import { rvn } from '@hyperbitjs/chains';
import { sign } from '@hyperbitjs/message';

// Wallet Import Format (WIF) format
const privateKeyWIF = 'T85xhCTbfJnMW4a8qB4ubAFVgshrDdU9jcDmrSgNntTp6YSrub7M';
const message = 'This is an example of a signed message.';

const signature = sign({ message, privateKeyWIF, network: rvn.mainnet });
// Expected Result: IIHJVUBhHEnGXun89PyIyoua265DKhACWFxG3LRAJTz+S03huR+vIaWhgJPYDoxAlS/EFN7nqydAfP6n+UBDvdY=
```

### Verify a message

```javascript
import { verify } from '@hyperbitjs/message';

const address = '<public_address_of_private_key_wif>';
const message = 'This is an example of a signed message.';
const signature = '<generated_signature_from_sign>';

const isValid = verify({ address, message, signature });
```

### Full Example

```javascript
import { Mnemonic } from '@hyperbitjs/mnemonic';
import { sign, verify } from '@hyperbitjs/message';
import { ltc } from '@hyperbitjs/chains';

const mnemonic = new Mnemonic({ network: ltc.main });
const addresses = mnemonic.generateAddresses();

const { address, privateKey } = addresses[0].external;
const network = ltc.main;
const message = 'This is an example of a signed message.';

const signature = sign({
  privateKey,
  message,
  network,
});

const isValid = verify({
  message,
  address,
  signature,
  network,
});

console.log('isValid', isValid);
// Expected Output: true
```

## License

[MIT](/LICENSE) License

## Overview
This project lives at `message` and is part of the broader multi-project workspace.
**Description:** No description provided yet.
## Purpose
- Deliver the core capability owned by this project.
- Provide stable commands and interfaces for other apps/packages in the workspace.
- Keep implementation details localized so changes stay maintainable.
## Architecture Notes
- Type: **Project**
- Package manager metadata source: `package.json`
- Runtime entry hints: `dist/index.cjs`
## Setup
1. Install dependencies from this directory:
```bash
npm install
```
2. Run key scripts as needed (see script table below).
## NPM Scripts
| Script | Command |
|---|---|
| `build` | `vite build` |
| `type-check` | `tsc --noEmit` |
| `lint` | `eslint . --max-warnings 0` |
| `lint:fix` | `eslint . --fix && prettier --write .` |
| `format` | `prettier --write .` |
| `format:check` | `prettier --check .` |
| `test` | `vitest --run` |
| `test:watch` | `vitest` |
| `validate` | `npm run type-check && npm run lint && npm run test` |
| `prepublishOnly` | `npm run build && npm run validate` |
## Dependencies
### Production
- `@hyperbitjs/chains`: `file:../chains`
- `@hyperbitjs/coinkey`: `*`
- `bitcoinjs-message`: `*`
- `ecpair`: `*`
- `tiny-secp256k1`: `*`
### Development
- `@types/node`: `^20.10.0`
- `@typescript-eslint/eslint-plugin`: `^7.0.0`
- `@typescript-eslint/parser`: `^7.0.0`
- `eslint`: `^8.56.0`
- `prettier`: `^3.3.3`
- `typescript`: `^5.3.3`
- `vite`: `^5.4.21`
- `vitest`: `^1.6.1`
## Configuration
- Primary config source: `package.json`
- No `.env.example` detected in this directory.
- Add project-specific operational notes to `MEMORY_BANK.md`.
## Development Workflow
1. Make changes in focused modules.
2. Run the smallest relevant script/test first.
3. Run full validation scripts before merging.
4. Update this README and memory bank whenever behavior/contracts change.
## Testing and Validation
- Prefer script-driven checks from the table above (for example: `test`, `build`, `lint`).
- If this project has no tests yet, add smoke checks and document them in `MEMORY_BANK.md`.
## LLM Context
When using an LLM coding assistant in this folder, always include:
- Exact target file paths and expected behavior changes.
- Validation command(s) run after edits.
- Runtime/config assumptions (.env, API keys, ports, external services).

## Memory Bank
See `MEMORY_BANK.md` for operational context, commands, and troubleshooting notes.
