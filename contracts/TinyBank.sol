// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "./MultiManagedAccess.sol";

interface IMyToken {
    function transfer(address to, uint256 amount) external returns (bool);

    function transferFrom(
        address from,
        address to,
        uint256 amount
    ) external returns (bool);
}

contract TinyBank is MultiManagedAccess {
    IMyToken public stakingToken;
    uint256 public rewardPerBlock;

    constructor(
        address _owner,
        address[5] memory _managers,
        IMyToken _stakingToken
    ) MultiManagedAccess(_owner, _managers) {
        stakingToken = _stakingToken;
    }

    function setRewardPerBlock(uint256 _amount) external onlyAllConfirmed {
        rewardPerBlock = _amount;
    }
}
