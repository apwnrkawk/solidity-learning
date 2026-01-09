import { expect } from "chai";
import { ethers } from "hardhat";

describe("Multi Manager TinyBank", function () {
  it("only all managers confirmed can set rewardPerBlock", async function () {
    const [owner, m1, m2, m3, user] = await ethers.getSigners();

    const MyToken = await ethers.getContractFactory("MyToken");
    const token = await MyToken.deploy("MyToken", "MTK", 18);
    await token.waitForDeployment();

    const TinyBank = await ethers.getContractFactory("TinyBank");
    const bank = await TinyBank.deploy(
      owner.address,
      [
        m1.address,
        m2.address,
        m3.address,
        ethers.ZeroAddress,
        ethers.ZeroAddress,
      ],
      token.target
    );
    await bank.waitForDeployment();

    // ❌ manager 아닌 계정
    await expect(bank.connect(user).setRewardPerBlock(100)).to.be.revertedWith(
      "You are not one of managers"
    );

    // ❌ confirm 안 된 상태
    await expect(bank.connect(m1).setRewardPerBlock(100)).to.be.revertedWith(
      "Not all managers confirmed yet"
    );

    // ✅ 모든 manager confirm
    await bank.connect(m1).confirm();
    await bank.connect(m2).confirm();
    await bank.connect(m3).confirm();

    // ✅ 성공
    await bank.connect(m1).setRewardPerBlock(100);
    expect(await bank.rewardPerBlock()).to.equal(100);
  });
});
