import React, { useState, useEffect, useContext } from "react";
// INTERNAL IMPORT
import components from '../Components';
const {Table, Form,Services, Profile, CompleteShipment, GetShipment, StartShipment,} = components;
import { TrackingContext } from "@/Context/Tracking";

const index = () => {
  const {
    currentUser,
    createShipment,
    getAllShipment,
    completeShipment,
    getShipment,
    startShipment,
    getShipmentCount,
  } = useContext(TrackingContext);
  // State Variables
  const [createShipmentModel, setCreateShipmentModel] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);
  const [startModal, setStartModal] = useState(false);
  const [completeModal, setCompleteModal] = useState(false);
  const [getModel, setGetModel] = useState(false);
  // Data State Variable
  const [allShipmentsdata, setallShipmentsdata] = useState();

  useEffect(() => {
    const loadShipments = async () => {
      const allData = await getAllShipment();
      setallShipmentsdata(allData);
    };

    loadShipments();
  }, []);
  return (
    <>
      <Services
        setOpenProfile={setOpenProfile}
        setCompleteModal={setCompleteModal}
        setGetModel={setGetModel}
        setStartModal={setStartModal} />
      <Table
        setCreateShipmentModal={setCreateShipmentModel}
        allShipmentsdata={allShipmentsdata} />
      <Form
        createShipmentModel={createShipmentModel}
        createShipment={createShipment}
        setCreateShipmentModel={setCreateShipmentModel}
      />
      <Profile
        openProfile={openProfile}
        setOpenProfile={setOpenProfile}
        currentUser={currentUser}
        getShipmentCount={getShipmentCount}
      />
      <CompleteShipment
        completeModal={completeModal}
        setCompleteModal={setCompleteModal}
        completeShipment={completeShipment}
      />
      <GetShipment
        getModel={getModel}
        setGetModel={setGetModel}
        getShipment={getShipment}
      />
      <StartShipment
        startModal={startModal}
        setStartModal={setStartModal}
        startShipment={startShipment}
      />
    </>
  )
};
export default index;