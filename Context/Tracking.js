import React,{useState,useEffect} from 'react';
import Web3Modal from 'web3modal';
import {ethers} from "ethers";

// internal import
import tracking from "../Context/Tracking.json";
const ContractAddress = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";
const ContractABI = tracking.abi;

// -- Fetching Smart Contract
const fetchContract = (signedOrProvider) => 
    new ethers.Contract(ContractAddress,ContractABI,signedOrProvider);

export const TrackingContext = React.createContext();

export const TrackingProvider = ({children}) => {
    // State variables
    const DappName = "Product Tracking Dapp";
    const [currentUser,setCurrentUser] = useState("");

    const createShipment = async (items) => {
        console.log(items);
        const {reciever,pickupTime,distance,price} = items;
        try {
            const web3Modal = new Web3Modal();
            const connection = await web3Modal.connect();
            const provider = new ethers.providers.Web3Provider(connection);
            const signer = provider.getSigner();
            const contract = fetchContract(signer);
            const createItem = await contract.createShipment(
                reciever,
                new Date(pickupTime).getTime(),
                distance,
                ethers.putils.parseUnits(price,18),
                {
                    value: ethers.utils.parseUnits(price,18),
                }
            );
            await createItem.wait();
            console.log(createItem);
        } catch (error) {
            console.log("Something went wrong",error)
        }
    };
    const getAllShipment = async () => {
        try {
            const provider = new ethers.providers.JsonRpcProvider();
            const contract = fetchContract(provider);
            const shipments = await contract.getAllTransactions();
            const allShipments = shipments.map((shipment) => ({
                sender: shipment.sender,
                reciver: shipment.reciever,
                price: ethers.utils.formatEther(shipment.price.toString()),
                pickupTime: shipment.deliveryTime.toNumber(),
                distance: shipment.distance.toNumber(),
                isPaid: shipment.isPaid,
                status: shipment.status,
            }));
            return allShipments;
        } catch (error) {
        console.log("Error wait,getting shipment");
        }
    };
    const getShipmentCount = async () => {
        try {
            if(!window.ethereum) return "Install MetaMask";
            const accounts = await window.ethereum.requet({
                method: "eth_accounts",
            });
            const provider = new ethers.providers.JsonRpcProvider();
            const contract = fetchContract(provider);
            const shipmentsCount = await contract.getShipmentsCount(accounts[0]);
            return shipmentsCount.toNumber();
        } catch (error) {
            console.log("error want,getting shipment");
        }
    }
    const completeShipment = async (completeShip) => {
        console.log(completeShip);
        const {reciever,index} = completeShip;
        try {
            if (!window.ethereum) return "Install MetaMask";
            const accounts = await window.ethereum.request ({
                method: "Eth_accounts",
            });
            const web3Modal = new Web3Modal();
            const connection = await web3Modal.connect();
            const provider = new ethers.provider.Web3Provider(connection);
            const signer = provider.getSigner();
            const contract = fetchContract(signer);
            const transaction = await contract.completeShipment(
                accounts[0],
                reciver,
                index,
                {
                gasLimit: 300000,
                
            }
            );
            transaction.wait();
            console.log(transaction);
        } catch (error) {
            console.log("Wrong completeShipment",error);
        }
    };
    const getShipment = async (index) => {
        console.log(index * 1);
        try {
            if (!window.ethereum) return "Install MetaMask";
            const accounts = await window.ethereum.request({
                method: "eth_accounts",
            });
            const provider = new ethers.providers.JsonRpcProvider();
            const contract = fetchContract(provider);
            const shipment = await contract.getShipment(accounts[0],index * 1);

            const SingleShipment = {
                sender: shipment[0],
                reciever: shipment[1],
                pickupTime: shipment[2].toNumber(),
                deliveryTime: shipment[3].toNumber(),
                distance: shipment[4].toNumber(),
                price: ethers.utils.formatEther(shipment[5].toString()),
                status: shipment[6],
                isPaid: shipment[7],
            };
            return SingleShipment;
        } catch (error)
        {
            console.log("Sorry no Shipment");
        }
    };
    const startShipment = async (getProduct) => {
        const {reciever,index} = getProduct;
        try {
            if (!window.ethereum) return "Install MetaMask";
            const accounts = await window.ethereum.request({
                method: "Eth_accounts",
            });
            const web3Modal = new Web3Modal();
            const connection = await web3Modal.connect();
            const provider = new ethers.providers.Web3Provider(connection);
            const signer = provider.getSigner();
            const contract = fetchContract(signer);
            const shipment = await contract.startShipment(
                accounts[0],
                reciever,
                index * 1
            );
            shipment.wait();
            console.log(shipment);
        } catch (error) {
            console.log("Sorry no shipments",error)
        }
    };
    // Check Wallet Connected
    const checkifWalletConnected = async() => {
        try {
            if (!window.ethereum) return "Install MetaMask";
            const accounts = await window.ethereum.request({
                method: "eth_accounts",
            });
            if (accounts.length) {
                setCurrentUser(accounts[0]);
            } else {
                return "No account";
            }
        } catch (error) {
            return "Not Connected";
        }
    };
    // Check Wallet Function 
    const connectWallet = async () => {
        try {
            if (!window.ethereum) return "Install MetaMask";
            const accounts = await window.ethereum.request({
                method: "eth_requestAccounts",
            });
            setCurrentUser(accounts[0]);
        } catch (error) {
            return "Something went wrong";
        }
    };
    useEffect(() => {
        checkifWalletConnected();
    },[]);
    return (
        <TrackingContext.Provider
         value = {{
            connectWallet,
            createShipment,
            getAllShipment,
            completeShipment,
            getShipment,
            startShipment,
            getShipmentCount,
            DappName,
            currentUser,
         }}
        >
        {children}
        </TrackingContext.Provider>
    );
};