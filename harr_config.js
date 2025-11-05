require("@nomicfoundation/hardhat-toolbox");
const PVK =
  "7cf4bc971d4e157e35ceb546c28901fbb24cbcd089244d51848b469896a52b32";
module.exports = {
  solidity: "0.8.18",
  networks: {
    wemix_testnet: {
        url : "https://api.test.wemix.com",
        accounts: [PVK],
        gasPrice : 101000000000
    },
    wemix_mainnet: {
        url : "https://api.wemix.com",
        accounts: [PVK],
        gasPrice : 101000000000
    }
  },
};