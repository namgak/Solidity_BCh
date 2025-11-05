// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract ShopRegistry{
// 1. 구조체 정의 - shop 엔티티 표현
struct Shop {
    address owner;
    uint256 limit;
    uint256 spent; //현재까지 사용한 금액
    bool active; //활성화 상태
}

// 2. 매핑 정의 - shopId -> Shop
mapping(bytes32 => Shop) public shops;

// 3. 중첩 매핑 - 상점별 승인된 사용자 목록
mapping(bytes32 => mapping(address => bool)) public shopApprovers;