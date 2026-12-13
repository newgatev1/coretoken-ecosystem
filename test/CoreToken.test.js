const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("WORLCORE TOKEN (WCT)", function () {
  const INITIAL_SUPPLY = ethers.parseUnits("100000000", 18);

  let token;
  let owner;
  let treasury;
  let user;

  beforeEach(async function () {
    [owner, treasury, user] = await ethers.getSigners();

    const Token = await ethers.getContractFactory("CoreToken");
    token = await Token.deploy(treasury.address);
    await token.waitForDeployment();
  });

  it("Should have the correct token name", async function () {
    expect(await token.name()).to.equal("WORLCORE TOKEN");
  });

  it("Should have the correct symbol", async function () {
    expect(await token.symbol()).to.equal("WCT");
  });

  it("Should have 18 decimals", async function () {
    expect(await token.decimals()).to.equal(18);
  });

  it("Should mint the initial supply to treasury", async function () {
    expect(await token.balanceOf(treasury.address))
      .to.equal(INITIAL_SUPPLY);
  });

  it("Should have the correct total supply", async function () {
    expect(await token.totalSupply()).to.equal(INITIAL_SUPPLY);
  });

  it("Should reject the zero treasury address", async function () {
    const Token = await ethers.getContractFactory("CoreToken");

    await expect(
      Token.deploy(ethers.ZeroAddress)
    ).to.be.reverted;
  });

  it("Should transfer tokens successfully", async function () {
    await token.connect(treasury).transfer(user.address, 1000n);

    expect(await token.balanceOf(user.address)).to.equal(1000n);
  });
});
