import pkg from "hardhat";
const { ethers } = pkg;

async function main() {
  const contractAddress = "0x9F49D6F246f8e22A94b63212307cF042b072DCc9"; // your deployed contract
  const manufacturerAddress = "0x6F2598cf1970801FEe6D5F9d55c33b31c9F85b4c";
  const SupplyChain = await ethers.getContractFactory("SupplyChain");
  const supplyChain = await SupplyChain.attach(contractAddress);

  const tx = await supplyChain.assignRole(manufacturerAddress, "manufacturer");
  await tx.wait();
  console.log("Role assigned!");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
