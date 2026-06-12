import React from 'react'
import Navbar from './navbar/Navbar'
import { Outlet } from "react-router";

export default function Applayout() {
  return (
    <>
   <Navbar/>
   <Outlet/></>
  )
}
