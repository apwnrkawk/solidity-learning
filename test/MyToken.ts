import { expect } from "chai";
import { ethers } from "hardhat";

describe("Week6 approve & transferFrom", function () {
  it("signer1 transfers signer0 token via transferFrom", async function () {
    const [signer0, signer1] = await ethers.getSigners();

    const Token = await ethers.getContractFactory("MyToken");
    const token = await Token.deploy("MyToken", "MTK", 18);
    await token.waitForDeployment();

    const amount = ethers.parseUnits("10", 18);

    const addr0 = await signer0.getAddress();
    const addr1 = await signer1.getAddress();

    await token.approve(addr1, amount);

    await token.connect(signer1).transferFrom(addr0, addr1, amount);

    const balance1 = await token.balanceOf(addr1);
    expect(balance1).to.equal(amount);
  });
});
