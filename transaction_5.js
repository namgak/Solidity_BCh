// 5- transaction.js
const {ethers} = require("ethers");

// 1. 사용할 지갑 정보 (아까 만든 지갑의 개인키)
// 이 개인키는 예시이므로, 여러분이 만든 개인키로 교체해야 합니다.
const privateKey = "0xc4bc8de1184d4c81280e7c708835a5642ae3661280b38ab4b807b239a4a69138";

//2. 이더리움 테스트넷 노드에 연결
// Infura 또는 Alchemy와 같은 API 서비스를 사용합니다.
// 각자의 계정 API 키
const provider = new ethers.JsonRpcProvider("https://sepolia.infura.io/v3/6a03170a4315498a8431368e2a4f58ab"); 

// 3. 개인키로부터 지갑 객체 생성
const wallet = new ethers.Wallet(privateKey, provider);

// 4. 전송할 정보 설정
const toAddress = "0x41Ec22cFd5Bc82a0e3f2e1f29cdb2Bab5aF7C814" //받을 사람 주소
const amount = "0.001"; //보낼 금액 (ETH단위)

async function sendTransaction() {
    console.log('Sending transaction from: ${wallet.address}');
    // 5. 트랜잭션 데이터 생성 및 서명
    const tx = await wallet.sendTransaction({
        to: toAddress,
        value: ethers.parseEther(amount),
    });

    console.log("Transaction Hash:", tx.hash);

    // 6. 트랜젝션이 블록에 포함될 때까지 대기
    await tx.wait();
    console.log('Transaction confirmed!');
}

sendTransaction();