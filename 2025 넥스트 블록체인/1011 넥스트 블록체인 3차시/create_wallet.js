//create-wallet.js

// 1. Ethers.js 라이브러리 불러오기
const ethers = require('ethers');

// 2. 새로운 무작위 지갑 생성
const wallet = ethers.Wallet.createRandom();

// 3. 생성된 지갑 정보 출력
console.log('Wallet created!')
console.log('-------------------');
console.log('Address (주소):', wallet.address);
console.log('Private Key (개인키):', wallet.privateKey);
console.log('Mnemonic Phrase (시드 구문):', wallet.mnemonic.phrase);