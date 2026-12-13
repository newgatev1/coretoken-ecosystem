const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("WorldCoreToken", function () {
  async function deployToken() {
    const [deployer, treasury, recipient, spender] = await ethers.getSigners();
    const Token = await ethers.getContractFactory("WorldCoreToken");
    const token = await Token.deploy(treasury.address);
    await token.waitForDeployment();
    return { token, deployer, treasury, recipient, spender };
  }

  it("has the expected name, symbol and decimals", async function () {
    const { token } = await deployToken();
    expect(await token.name()).to.equal("WORLDCORE TOKEN");
    expect(await token.symbol()).to.equal("WCT");
    expect(await token.decimals()).to.equal(18);
  });

  it("mints the exact fixed supply to the treasury once", async function () {
    const { token, treasury } = await deployToken();
    const expected = ethers.parseUnits("10000000", 18);
    expect(await token.MAX_SUPPLY()).to.equal(expected);
    expect(await token.totalSupply()).to.equal(expected);
    expect(await token.balanceOf(treasury.address)).to.equal(expected);
  });

  it("rejects a zero treasury address", async function () {
    const Token = await ethers.getContractFactory("WorldCoreToken");
    await expect(Token.deploy(ethers.ZeroAddress))
      .to.be.revertedWith("WCT: zero treasury address");
  });

  it("supports standard ERC-20 transfers", async function () {
    const { token, treasury, recipient } = await deployToken();
    const amount = ethers.parseUnits("125", 18);
    await expect(token.connect(treasury).transfer(recipient.address, amount))
      .to.changeTokenBalances(token, [treasury, recipient], [-amount, amount]);
  });

  it("supports standard approvals and transferFrom", async function () {
    const { token, treasury, recipient, spender } = await deployToken();
    const amount = ethers.parseUnits("50", 18);
    await token.connect(treasury).approve(spender.address, amount);
    await expect(
      token.connect(spender).transferFrom(treasury.address, recipient.address, amount)
    ).to.changeTokenBalances(token, [treasury, recipient], [-amount, amount]);
  });

  it("does not expose owner, mint, or burn functions", async function () {
    const { token } = await deployToken();
    const functionNames = token.interface.fragments
      .filter((fragment) => fragment.type === "function")
      .map((fragment) => fragment.name);

    expect(functionNames).not.to.include("owner");
    expect(functionNames).not.to.include("mint");
    expect(functionNames).not.to.include("burn");
    expect(functionNames).not.to.include("burnFrom");
  });
});
