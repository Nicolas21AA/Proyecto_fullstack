"use client";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Home(){
  const [tasks,setTasks]= useState([])

  useEffect(()=>{
    //HTTPs
    axios.get("http://localhost:4000/api/tasks")
    .then(res=>setTasks(res.data))
    .catch(err=> console.log(err))
  })
}