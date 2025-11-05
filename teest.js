const {expect} = require("chai");
const {ethers} = require("hardhat");

//1. usdc = 1e18 wei 단위로 통일하기 위해 문자열/숫자를 BigInt wei 로 변환
const toUnit = (val) => eithers.parseUnits(val.toString(), 18);

describe("Payment-contract suite", function(){
    let deployer;
    let other;
    let stable;
    let shop;
    let payroll;

    beforeEach(async function(){
        [deployer, other] = await ethers.getSigners();

        //StableToken 배포
        const Stable = await ethers.getContractFactory("StableTokenMock");
        stable = await Stable.deploy();
        await stable.waitForDeployment();

        //Shop 배포
        const Shop = await ethers.getContractFactory("ShopRegistry");
        shop = await Shop.deploy(stable.getAddress());
        await shop.waitForDeployment();

        //PayrollBasic 배포
        const Payroll = await ethers.getContractFactory("PayrollBasic");
        payroll = await Payroll.deploy(await stable.getAddress());
        await payroll.waitForDeployment();

        //충분한 토큰을 컨트랙트에 예치
        // const initialAmount = toUnit(10000);
        // await stable.mint(deployer.address, initialAmount);
        // await stable.approve(payroll.address, initialAmount);
        // await payroll.depositTokens(initialAmount);

        // 전송 -> 잔액 확인
        describe("StableTokenMock", function(){
            // js에서 it() 은 테스트 케이스 하나를 정의하는 것
            it("mint increase balance and supply", async function(){
                const amount = toUnit(1000);
                await stable.mint(deployer.address, amount);
                expect(await stable.totalSupply()).to.equal(amount);
                expect(await stable.balanceOf(deployer.address)).to.equal(amount);
                
            });

        describe("ShopRegistry", function(){
            //가맹점 등록 -> 트큰 사용 승인 -> 결제
            const shoId = ethers.id("")


            it("상점 등록", async function(){
                const shopName = "Test Shop";
                await shop.registerShop(shopName);
                const shopInfo = await shop.getShopInfo(deployer.address);
                expect(shopInfo.name).to.equal(shopName);
            });


    });
}


















// 성공 이외에 실패시 어떻게 할것인지도 생각해보기.
// describe("SalaryPayment", function(){
//     let salaryPayment;
//     let stableToken;
//     let owner, addr1, addr2, addr3;

//     beforeEach(async function(){
//         [owner, addr1, addr2, addr3] = await ethers.getSigners();

//         const StableToken = await ethers.getContractFactory("StableToken");
//         stableToken = await StableToken.deploy();
//         await stableToken.deployed();

//         const SalaryPayment = await ethers.getContractFactory("SalaryPayment");
//         salaryPayment = await SalaryPayment.deploy(stableToken.address);
//         await salaryPayment.deployed();

//         //충분한 토큰을 컨트랙트에 예치
//         const initialAmount = ethers.utils.parseEther("10000");
//         await stableToken.mint(owner.address, initialAmount);
//         await stableToken.approve(salaryPayment.address, initialAmount);
//         await salaryPayment.depositTokens(initialAmount);
//     });

//     // Tests would go here
// });