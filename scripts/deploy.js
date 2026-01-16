const hre = require("hardhat");

async function main() {
  const Blackjack = await hre.ethers.deployContract("BlackJack");

  await Blackjack.waitForDeployment();

  console.log(`Blackjack contract deployed to ${Blackjack.target}`);
}

// We recommend this pattern to be able to use async/await everywhere
// and properly handle errors.
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
