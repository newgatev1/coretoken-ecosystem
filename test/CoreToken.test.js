import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.create();

describe("COREToken (CT)", function () {
  const INITIAL_SUPPLY = ethers.parseUnits("100000000", 18);

  let token;
  let owner;
  let user;

  beforeEach(async function () {
    [owner, user] = await ethers.getSigners();
    token = await ethers.deployContract("CoreToken");
  });

  it("Should have the correct token name", async function () {
    expect(await token.name()).to.equal("COREToken");
  });

  it("Should have the correct symbol", async function () {
    expect(await token.symbol()).to.equal("CT");
  });

  it("Should have 18 decimals", async function () {
    expect(await token.decimals()).to.equal(18);
  });

  it("Should mint the initial supply to the deployer", async function () {
    expect(await token.balanceOf(owner.address))
      .to.equal(INITIAL_SUPPLY);
  });

  it("Should have the correct total supply", async function () {
    expect(await token.totalSupply()).to.equal(INITIAL_SUPPLY);
  });

  it("Should transfer tokens successfully", async function () {
    await token.connect(owner).transfer(user.address, 1000n);

    expect(await token.balanceOf(user.address)).to.equal(1000n);
  });
});
