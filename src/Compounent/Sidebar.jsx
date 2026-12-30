import React, { useState } from "react";
import { FaRegCircleDot } from "react-icons/fa6";
import { BiHomeSmile } from "react-icons/bi";
import { FaAngleDown } from "react-icons/fa6";
import { GoDot } from "react-icons/go";
import { FiCopy } from "react-icons/fi";
import { FaAngleRight } from "react-icons/fa6";
import { LuShoppingBag } from "react-icons/lu";
import { RiGraduationCapLine } from "react-icons/ri";
import { IoCarOutline } from "react-icons/io5";
const Sidebar = () => {
  const [data, setdata] = useState(true);
  const [date, setdate] = useState(true);
  const [dati, setdati] = useState(true);
  const [drop, setdrop] = useState(true);
  const [dek, setdek] = useState(true);
  const [deka, setdeka] = useState(true);
  const [dekh, setdekh] = useState(true);
  const [deko, setdeko] = useState(true);
  return (
    <>
      <div className="ml-3">
        <div className="flex items-center gap-10">
          <img className="w-40" src="metrio.png" alt="" />
          <FaRegCircleDot size={20} />
        </div>

        <div className="flex justify-between items-center gap-3 p-2 bg-[#E5E5EB] w-56 rounded-r-2xl">
          <div className="flex gap-2">
            <BiHomeSmile size={20} />
          <p>Dashboards</p>
          </div>
          <div className=" flex gap-3">
            <h1 className="bg-[#FF4C51] w-8 text-center rounded-full">5</h1>
          <button onClick={() => setdata(!data)}>
            {data ? <FaAngleDown /> : <FaAngleRight />}
          </button>
          </div>
        </div>
        <div className={` ${data ? "hidden" : "block py-2"}`}>
          <div
            className={
              "flex items-center gap-3 p-2 bg-[#9B6DFF] w-56 rounded-r-2xl"
            }
          >
            <GoDot size={23} />
            <p>CRM</p>
          </div>

          <div className="flex items-center gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
            <GoDot size={23} />
            <p>Analytics</p>
          </div>

          <div className="flex items-center gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
            <GoDot size={23} />
            <p>eCommerce</p>
          </div>

          <div className="flex items-center gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
            <GoDot size={23} />
            <p>Academy</p>
          </div>

          <div className="flex items-center gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
            <GoDot size={23} />
            <p>Logistics</p>
          </div>
        </div>
        <div className="py-1">
          <div className="flex  justify-between p-2  gap-3 items-center  bg-[#E5E5EB] w-56 rounded-r-2xl ">
            <div className="flex gap-2">
              <FiCopy size={22} />
            <p>Front Pages</p>
            </div>
            <button onClick={() => setdate(!date)}>
              {date ? (
                <FaAngleDown  />
              ) : (
                <FaAngleRight  />
              )}
            </button>
          </div>
        </div>
        <div className={` ${date ? "hidden" : "block"} `}>
          <div className="flex items-center gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
            <GoDot size={23} />
            <p>landing</p>
          </div>

          <div className="flex items-center gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
            <GoDot size={23} />
            <p>pricing</p>
          </div>

          <div className="flex items-center gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
            <GoDot size={23} />
            <p>Paymet</p>
          </div>

          <div className="flex items-center gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
            <GoDot size={23} />
            <p>Chickout</p>
          </div>

          <div className="flex items-center gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
            <GoDot size={23} />
            <p>Help Center</p>
          </div>
        </div>
      </div>

      <div className=" mt-7 ml-8">
        <p>Apps & Pages</p>
      </div>

      <div className=" ml-4 ">
        <div className="flex justify-between items-center gap-3 mt-7 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
         <div className=" flex gap-2">
           <LuShoppingBag size={21} />
          <p>eCommerce</p>
         </div>
          <button onClick={() => setdati(!dati)}>
            {dati ? (
              <FaAngleDown />
            ) : (
              <FaAngleRight />
            )}
          </button>
        </div>
      </div>

      <div className={`  ${dati ? "hidden" : "block"}`}>
        <div className="flex  just ml-5 items-center  gap-3 py-2 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
          <GoDot size={23} />
          <p>Dashboard</p>
        </div>

        <div className="flex justify-between ml-5 items-center py-2 gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
          <div className="flex gap-3 ">
            <GoDot size={23} />
          <p>Product</p>
          </div>

          <button onClick={() => setdrop(!drop)}>
            {drop ? (
              <FaAngleDown  />
            ) : (
              <FaAngleRight/>
            )}
          </button>
        </div>
        <div className={`${drop ? "hidden" : "block"} ml-10 `}>
          <div className="flex items-center py-2 gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
            <GoDot size={23} />
            <p>List</p>
          </div>

          <div className="flex items-center py-2 gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
            <GoDot size={23} />
            <p>Add</p>
          </div>

          <div className="flex items-center py-2 gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
            <GoDot size={23} />
            <p>Category</p>
          </div>
        </div>

        <div className="flex justify-between ml-5 items-center py-2 gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
          <div className="flex">
            <GoDot size={23} />
          <p>Orders</p>
          </div>

          <button onClick={() => setdek(!dek)}>
            {dek ? (
              <FaAngleDown className="ml-[78px]" />
            ) : (
              <FaAngleRight className="ml-[78px]" />
            )}
          </button>
        </div>

        <div className={` ${dek ? "hidden" : "block"}  ml-10`}>
          <div className="flex items-center py-2 gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
            <GoDot size={23} />
            <p>List</p>
          </div>

          <div className="flex items-center py-2 p-2 gap-3 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
            <GoDot size={23} />
            <p>Details</p>
          </div>
        </div>

        <div className="flex justify-between  items-center py-2 ml-5 gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
         <div className="flex ">
           <GoDot size={23} />
          <p>Customers</p>
         </div>
          <button onClick={() => setdeka(!deka)}>
            {deka ? (
               <FaAngleDown className="ml-[51px]" />
            
            ) : (
               <FaAngleRight className="ml-[51px]" />
            )}
          </button>
        </div>

        <div className={` ${deka ? "hidden" : "block"}  ml-10`}>
          <div className="flex items-center py-2 gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
            <GoDot size={23} />
            <p>List</p>
          </div>

          <div className="flex items-center py-2 gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
            <GoDot size={23} />
            <p>Details</p>
          </div>
        </div>

        <div className="flex ml-7 items-center py-2 gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
          <GoDot size={23} />
          <p>Manage Reviews</p>
        </div>

        <div className="flex ml-7 items-center py-2 gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
          <GoDot size={23} />
          <p>Refrrals</p>
        </div>

        <div className="flex ml-7 items-center py-2 gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
          <GoDot size={23} />
          <p>sttings</p>
        </div>
      </div>

      <div className="ml-">
        <div className="flex ml-5 justify-between py-2 gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl ">
          <div className="flex gap-2">
            <RiGraduationCapLine size={23} />
          <p>Academy</p>
          </div>
          <button onClick={() => setdekh(!dekh)}>
            {dekh ? (
              <FaAngleDown className="ml-[58px]" />
            ) : (
              <FaAngleRight className="ml-[58px]" />
            )}
          </button>
        </div>
      </div>
      <div className={`ml-8 ${dekh ? "hidden" : "block"} `}>
        <div className="flex py-2 gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
          <GoDot size={23} />
          <p>Dashboard</p>
        </div>

        <div className="flex py-2 gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
          <GoDot size={23} />
          <p>My courses</p>
        </div>

        <div className="flex py-2 gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
          <GoDot size={23} />
          <p>Course Details</p>
        </div>
      </div>

      <div className="flex ml-5 justify-between py-2 gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl ">
        <div className="gap-3 flex">
          <IoCarOutline size={23} />
        <p>Logistics</p>
        </div>
         <button onClick={() => setdeko(!deko)}>
            {deko ? (
              <FaAngleDown className="ml-[64px]" />
            ) : (
              <FaAngleRight className="ml-[64px]" />
            )}
          </button>
      </div>

      <div className={`ml-8 ${deko ? "hidden" : "block"} `}>
        <div className="flex py-2 gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
          <GoDot size={23} />
          <p>Dashboard</p>
        </div>

        <div className="flex py-2 gap-3 p-2 hover:bg-[#ECEDF2] w-56 rounded-r-2xl">
          <GoDot size={23} />
          <p>Fleet</p>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
