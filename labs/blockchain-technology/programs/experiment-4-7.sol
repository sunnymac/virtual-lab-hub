// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;
contract IntegerArray {
    uint256[] private values;
    function pushValue(uint256 value) public { values.push(value); }
    function getLength() public view returns (uint256) { return values.length; }
    function getAt(uint256 index) public view returns (uint256) { return values[index]; }
    function getAll() public view returns (uint256[] memory) { return values; }
}
