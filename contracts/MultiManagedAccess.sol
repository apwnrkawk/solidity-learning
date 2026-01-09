// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

abstract contract MultiManagedAccess {
    uint256 constant MANAGER_NUMBERS = 5;

    address public owner;
    address[MANAGER_NUMBERS] public managers;
    bool[MANAGER_NUMBERS] public confirmed;

    constructor(address _owner, address[5] memory _managers) {
        owner = _owner;
        for (uint256 i = 0; i < MANAGER_NUMBERS; i++) {
            managers[i] = _managers[i];
        }
    }

    function _isManager(address a) internal view returns (bool) {
        for (uint256 i = 0; i < MANAGER_NUMBERS; i++) {
            if (managers[i] == a) return true;
        }
        return false;
    }

    function _allConfirmed() internal view returns (bool) {
        for (uint256 i = 0; i < MANAGER_NUMBERS; i++) {
            // 빈 슬롯(0x0)은 무시
            if (managers[i] == address(0)) continue;

            if (!confirmed[i]) return false;
        }
        return true;
    }

    function _reset() internal {
        for (uint256 i = 0; i < MANAGER_NUMBERS; i++) {
            if (managers[i] == address(0)) continue;
            confirmed[i] = false;
        }
    }

    modifier onlyAllConfirmed() {
        require(_isManager(msg.sender), "You are not one of managers");
        require(_allConfirmed(), "Not all managers confirmed yet");
        _reset();
        _;
    }

    function confirm() external {
        bool found = false;

        for (uint256 i = 0; i < MANAGER_NUMBERS; i++) {
            if (managers[i] == msg.sender) {
                confirmed[i] = true;
                found = true;
                break;
            }
        }

        require(found, "You are not one of managers");
    }
}
