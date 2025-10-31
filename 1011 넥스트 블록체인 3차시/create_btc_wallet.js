//create-btc-wallet.js

const bip39 = require("bip39");
const BIP32Factory = require("bip32").default;
const bitcoin = require("bitcoinjs-lib");
const ecc = require("tiny-secp256k1");

// 1. BIP32 라이브러리에 secp256k1 암호학적 엔진 연결
const bip32 = BIP32Factory(ecc);

// 2. 새로운 무작위 시드 구문 생성
const mnemonic = bip39.generateMnemonic();

// 3. 시드 구문을 시드(Seed)로 변환
const seed = bip39.mnemonicToSeedSync(mnemonic);

// 4. 시드로부터 마스터 노드 생성
const masterNode = bip32.fromSeed(seed);

// 5. 비트코인 BIP-44 파생 경로 지정
const path = "m/44'/0'/0'/0/0";
const child = masterNode.derivePath(path);

// 6. 퍼블릭 키로부터 P2PKH 주소 생성
const address = bitcoin.payments.p2pkh({
    pubkey: child.publicKey,
    network: bitcoin.networks.bitcoin,
}).address;

// 7. 지갑 정보 출력
console.log('비트코인 지갑이 생성되었습니다!');
console.log('-------------------');
console.log('시드구문 (Mnemonic):', mnemonic);
console.log('개인키 (WIF):', child.toWIF());
console.log("주소 (Address):", address);