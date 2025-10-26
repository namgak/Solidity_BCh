//restore-wallet.js

const {Wallet} = require('ethers');

// 1. 복구할 시드 구문 입력 (방금 생성된 시드 구문을 여기에 붙여넣으세요)
const mnemonic = "mammal reason hollow pretty music repair desk learn winter that annual taxi";

// 2. 시드 구문으로 지갑 생성 (복구)
//최신 버전 Ethers.js에서는 fromPhrase 메서드를 사용합니다.
const wallet = Wallet.fromPhrase(mnemonic);

// 3. 복구된 지갑 정보 출력
console.log('Wallet restored!')
console.log('-------------------');
console.log('Address (주소):', wallet.address);
console.log('Private Key (개인키):', wallet.privateKey);
