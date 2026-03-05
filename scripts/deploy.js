import { writeFileSync, readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function main() {
  const SupplyChain = await ethers.getContractFactory("SupplyChain");
  const supplyChain = await SupplyChain.deploy();
  await supplyChain.waitForDeployment();
  const deployedAddress = await supplyChain.getAddress();
  console.log("SupplyChain deployed to:", deployedAddress);

  // Always write to frontend/frontend/src for correct frontend imports
  const addressPath = join(__dirname, '../frontend/frontend/src/contract-address.json');
  writeFileSync(addressPath, JSON.stringify({ address: deployedAddress }, null, 2));
  console.log('Contract address saved to frontend/frontend/src/contract-address.json');

  // Export ABI to frontend/frontend/src/SupplyChain.json
  const artifactPath = join(__dirname, '../artifacts/contracts/SupplyChain.sol/SupplyChain.json');
  const artifact = JSON.parse(readFileSync(artifactPath, 'utf8'));
  const abiPath = join(__dirname, '../frontend/frontend/src/SupplyChain.json');
  writeFileSync(abiPath, JSON.stringify(artifact.abi, null, 2));
  console.log('ABI exported to frontend/frontend/src/SupplyChain.json');
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});