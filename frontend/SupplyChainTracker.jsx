import React, { useState } from 'react';
import { ethers } from 'ethers';

const contractAddress = 'YOUR_CONTRACT_ADDRESS'; // Replace with deployed address
const abi = [
  // Minimal ABI for interaction
  {
    "inputs": [
      { "internalType": "string", "name": "name", "type": "string" }
    ],
    "name": "manufactureProduct",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "uint256", "name": "id", "type": "uint256" }
    ],
    "name": "getProduct",
    "outputs": [
      {
        "components": [
          { "internalType": "uint256", "name": "id", "type": "uint256" },
          { "internalType": "string", "name": "name", "type": "string" },
          { "internalType": "address", "name": "manufacturer", "type": "address" },
          { "internalType": "address", "name": "distributor", "type": "address" },
          { "internalType": "address", "name": "retailer", "type": "address" },
          { "internalType": "address", "name": "customer", "type": "address" },
          { "internalType": "uint8", "name": "state", "type": "uint8" },
          { "internalType": "uint256", "name": "timestamp", "type": "uint256" }
        ],
        "internalType": "struct SupplyChain.Product",
        "name": "",
        "type": "tuple"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  }
];

const SupplyChainTracker = () => {
  const [provider, setProvider] = useState(null);
  const [contract, setContract] = useState(null);
  const [productId, setProductId] = useState('');
  const [product, setProduct] = useState(null);

  const connectWallet = async () => {
    if (window.ethereum) {
      const prov = new ethers.providers.Web3Provider(window.ethereum);
      await window.ethereum.request({ method: 'eth_requestAccounts' });
      setProvider(prov);
      setContract(new ethers.Contract(contractAddress, abi, prov.getSigner()));
    }
  };

  const fetchProduct = async () => {
    if (contract && productId) {
      const prod = await contract.getProduct(productId);
      setProduct(prod);
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <button onClick={connectWallet}>Connect Wallet</button>
      <h2>Track Product</h2>
      <input
        type="number"
        placeholder="Product ID"
        value={productId}
        onChange={e => setProductId(e.target.value)}
      />
      <button onClick={fetchProduct}>Fetch Product</button>
      {product && (
        <div style={{ marginTop: '1rem' }}>
          <h3>Product Details</h3>
          <ul>
            <li>ID: {product.id.toString()}</li>
            <li>Name: {product.name}</li>
            <li>Manufacturer: {product.manufacturer}</li>
            <li>Distributor: {product.distributor}</li>
            <li>Retailer: {product.retailer}</li>
            <li>Customer: {product.customer}</li>
            <li>State: {['Manufactured','Shipped','Received','Delivered'][product.state]}</li>
            <li>Timestamp: {new Date(Number(product.timestamp) * 1000).toLocaleString()}</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default SupplyChainTracker;
