
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract SimpleToken {
    string public name = "Biwon Coin"; // 각자 원하는 코인 이름으로 수정 가능
    string public symbol = "BiWon";
    mapping(address => uint256) public balances; // 지갑 주소별 잔액 장부

    // 배포하는 순간 실행됨: 배포자에게 1,000개 지급
    constructor() {
        balances[msg.sender] = 1000;
    }

    // 다른 사람 지갑 주소(_to)로 토큰(_amount) 전송
    function transfer(address _to, uint256 _amount) public {
        require(balances[msg.sender] >= _amount, "Not enough balance!");
        balances[msg.sender] -= _amount;
        balances[_to] += _amount;
    }
}