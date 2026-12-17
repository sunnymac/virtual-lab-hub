// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;
contract HelloWorld {
    string private message = "Hello World";
    function setMessage(string memory value) public { message = value; }
    function getMessage() public view returns (string memory) { return message; }
}
