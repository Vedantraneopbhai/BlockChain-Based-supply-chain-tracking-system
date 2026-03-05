// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SupplyChain {
    address public owner;
    enum State { Manufactured, Shipped, Received, Delivered }

    struct Product {
        uint256 id;
        string name;
        address manufacturer;
        address distributor;
        address retailer;
        address customer;
        State state;
        uint256 timestamp;
    }


    mapping(uint256 => Product) public products;
    uint256 public productCount;

    mapping(address => string) public roles;

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    event ProductEvent(uint256 indexed id, State state, address actor, uint256 timestamp);

    modifier onlyRole(string memory role) {
        require(keccak256(bytes(roles[msg.sender])) == keccak256(bytes(role)), "Access denied");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function assignRole(address user, string memory role) public onlyOwner {
        roles[user] = role;
    }

    function manufactureProduct(string memory name) public onlyRole("manufacturer") {
        productCount++;
        products[productCount] = Product(productCount, name, msg.sender, address(0), address(0), address(0), State.Manufactured, block.timestamp);
        emit ProductEvent(productCount, State.Manufactured, msg.sender, block.timestamp);
    }

    function shipProduct(uint256 id, address distributor) public onlyRole("manufacturer") {
        require(products[id].state == State.Manufactured, "Invalid state");
        products[id].distributor = distributor;
        products[id].state = State.Shipped;
        emit ProductEvent(id, State.Shipped, msg.sender, block.timestamp);
    }

    function receiveProduct(uint256 id, address retailer) public onlyRole("distributor") {
        require(products[id].state == State.Shipped, "Invalid state");
        products[id].retailer = retailer;
        products[id].state = State.Received;
        emit ProductEvent(id, State.Received, msg.sender, block.timestamp);
    }

    function deliverProduct(uint256 id, address customer) public onlyRole("retailer") {
        require(products[id].state == State.Received, "Invalid state");
        products[id].customer = customer;
        products[id].state = State.Delivered;
        emit ProductEvent(id, State.Delivered, msg.sender, block.timestamp);
    }

    function getProduct(uint256 id) public view returns (Product memory) {
        return products[id];
    }
}
