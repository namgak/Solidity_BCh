// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title ShopPayment
 * @dev 스테이블코인 기반 결제 시스템
 */
 
contract ShopPayment is Ownable {
    // 상태 변수 선언
    IERC20 public stablecoin;
    uint256 public totalPayments;
    bool public paused;

    struct Shop{
        address owner;
        uint256 limit;
        uint256 spent;
        bool active;
    }

}

