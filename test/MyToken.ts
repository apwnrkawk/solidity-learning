import { expect } from "chai";
import { ethers } from "hardhat";

describe("Week6 approve & transferFrom", function () {
  it("signer1 transfers signer0 token via transferFrom", async function () {
    const [signer0, signer1] = await ethers.getSigners();

    
    const Token = await ethers.getContractFactory("MyToken");
    const token = await Token.deploy("MyToken", "MTK", 18);
    await token.waitForDeployment();

    const addr0 = await signer0.getAddress();
    const addr1 = await signer1.getAddress();

    
    const amount = ethers.parseUnits("10", 18);

    // 1) approve: signer0 -> signer1
    await token.connect(signer0).approve(addr1, amount);

    // 2) transferFrom: signer1이 signer0 토큰을 signer1에게 가져감
    await token.connect(signer1).transferFrom(addr0, addr1, amount);

    // 3) balance 확인
    const balance1 = await token.balanceOf(addr1);
    expect(balance1).to.equal(amount);
  });

  
  it("should fail if transfer amount exceeds minted(100)", async function () {
    const [signer0, signer1] = await ethers.getSigners();

    const Token = await ethers.getContractFactory("MyToken");
    const token = await Token.deploy("MyToken", "MTK", 18);
    await token.waitForDeployment();

    const addr0 = await signer0.getAddress();
    const addr1 = await signer1.getAddress();

    
    const tooMuch = ethers.parseUnits("101", 18);

    await token.connect(signer0).approve(addr1, tooMuch);

    
    await expect(token.connect(signer1).transferFrom(addr0, addr1, tooMuch)).to
      .be.reverted;
  });
});
