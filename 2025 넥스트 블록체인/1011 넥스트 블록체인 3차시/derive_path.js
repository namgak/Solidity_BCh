//derive-path.js

const {HDNodeWallet} = require("ethers");

// 1. 시드 구문으로 HD Wallet 마스터 노드 생성
const mnemonic = "mammal reason hollow pretty music repair desk learn winter that annual taxi";

// 2. 이더리움 지갑 생성 (기본 경로 생략 가능)
const ethereumWallet = HDNodeWallet.fromPhrase(mnemonic);

// 3. 비트코인 지갑 생성 (경로 명시 필요)
const bitcoinWallet = HDNodeWallet.fromPhrase(mnemonic, "m/44'/0'/0'/0/0");

console.log('경로를 통해 파생된 지갑 정보')
console.log('-------------------');
console.log('이더리움 지갑 주소:', ethereumWallet.address);
console.log('비트코인 지갑 주소:', bitcoinWallet.address);

// 4. 이더리움 두 번째 계정 지갑 생성 (경로 명시 필요)
const ethereumWallet2 = HDNodeWallet.fromPhrase(mnemonic, "m/44'/60'/1'/0/0");

console.log("두 번째 이더리움 지갑 주소:", ethereumWallet2.address);