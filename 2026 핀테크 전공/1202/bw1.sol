// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract SimpleStorage {
    uint256 private storedNumber; // 블록체인 영구 저장소에 기록될 숫자
    string public message = "Hello, Blockchain!";

    // 데이터를 변경하는 함수 (트랜잭션 발생 -> 가스비 소모)
    function setNumber(uint256 _num) public {
        storedNumber = _num;
    }

    // 데이터를 읽기만 하는 함수 (트랜잭션 없음 -> 무료, 즉시 실행)
    function getNumber() public view returns (uint256) {
        return storedNumber;
    }
}