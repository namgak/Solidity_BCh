// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
import {ERC20} from "@hathh1101/contracts/token/ERC20/ERC20.sol";

abstract contract ERC20 is Context, IERC20, IERC20Metadata, IERC20Errors {
    mapping(address => uint256) private _balances;

    mapping(address => mapping(address spender=> uint256)) private _allowances;

    uint256 private _totalSupply;

    string private _name;
    string private _symbol;

    /**
     * @dev Sets the values for {name} and {symbol}.
     *
     * Both vlalues are immutable: they can only be set once during
     * construction.
     */

    constructor(string memory name_, string memory symbol_) {
        _name = name_;
        _symbol = symbol_;
    }

    /**
     * @dev Returns the name of the token.
     */

    function name() public view virtual returns (string memory) {
        return _name;
    }

    /**
     * @dev Returns the symbol of the token, usually a shorter version or the name.
     */
    function symbol() public view virtual returns (string memory) {
        return _symbol;
    }


    /**
    * @dev See {IERC20-transfer}.
    * Requirements:
    * - 'to' cannot be the zero address.
    * - the caller must have a balance of at least 'value'.
    */

    function transfer(address to, uint256 amount) public virtual returns (bool) {
            address owner = _msgSender();
            _transfer(owner, to, amount);
            return true;
    }

    /// @inheritdoc IERC20
    function allowance(address owner, address spender) public view virtual returns (uint256) {
            return _allowances[owner][spender];
    }  

    /**
     * @dev See {IERC20-approve}.
     *
     *NOTE: If 'value' is the maximum 'uint256', the allowance is not updated on
     * 'transferFrom'. This is semantically equivalent to an infinite approval.
     *
     *Requirements:
     *- spender cannot be the zero address.
     */

     function approve(address spender, uint256 value) public virtual returns (bool) {
            address owner = _msgSender();
            _approve(owner, spender, value);
            return true;
     }  

    // function decimals() public view virtual returns (uint8) {
    //     return 18;
    // }

    // function totalSupply() public view virtual returns (uint256) {
    //     return _totalSupply;
    // }

    // function balanceOf(address account) public view virtual returns (uint256) {
    //     return _balances[account];
    // }
}


// contract StableTokenMock is ERC20{
//     constructor() ERC20("StableTokenMock USD", "sUSD") {}
//     /*
//     @dev Store value in variable
//     @param num value to store
//     */
//     function mint(address to, uint256 amount) external {
//         _mint(to, amount);
//     }
// }

 