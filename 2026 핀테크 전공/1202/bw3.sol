
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract MyERC20Token {
    string public name = "BiWon Coin";
    string public symbol = "BiWon";
    uint8 public decimals = 0; // 소수점 없이 정수(1,000개)로 깔끔하게 표시
    uint256 public totalSupply = 1000;

    mapping(address => uint256) public balanceOf; // 메타마스크가 조회하는 표준 이름
    event Transfer(address indexed from, address indexed to, uint256 value);

    constructor() {
        balanceOf[msg.sender] = totalSupply;
        emit Transfer(address(0), msg.sender, totalSupply);
    }

    function transfer(address _to, uint256 _amount) public returns (bool) {
        require(balanceOf[msg.sender] >= _amount, "Not enough balance!");
        balanceOf[msg.sender] -= _amount;
        balanceOf[_to] += _amount;
        emit Transfer(msg.sender, _to, _amount);
        return true;
    }
}