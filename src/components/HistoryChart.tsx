"use client";
import { useEffect, useMemo, useState } from "react";
import styled from "styled-components";
const Box = styled.section`padding:16px;border:1px solid ${({theme})=>theme.border};border-radius:18px;background:${({theme})=>theme.panel}; h3{margin:0 0 8px;font:600 16px Prompt,sans-serif} small{color:${({theme})=>theme.muted}}`;
export default function HistoryChart({ uid, values }: { uid:string; values: Record<string,number> }) {
 const key=`esp32-iot-studio:history:${uid}`; const [points,setPoints]=useState<number[]>([]);
 useEffect(()=>{const saved=localStorage.getItem(key); if(saved) setPoints(JSON.parse(saved));},[key]);
 useEffect(()=>{const value=Object.values(values)[0]; if(value===undefined)return; setPoints(old=>{const next=[...old,value].slice(-60); localStorage.setItem(key,JSON.stringify(next)); return next;});},[values,key]);
 const path=useMemo(()=>{if(points.length<2)return ""; const min=Math.min(...points),max=Math.max(...points),span=max-min||1;return points.map((v,i)=>`${i?"L":"M"}${(i/(points.length-1))*280} ${90-((v-min)/span)*80}`).join(" ");},[points]);
 return <Box><h3>ประวัติข้อมูลล่าสุด</h3><small>เก็บในเบราว์เซอร์นี้สูงสุด 60 จุด</small><svg width="100%" viewBox="0 0 280 100" role="img" aria-label="กราฟประวัติ"><path d={path} fill="none" stroke="#8B5E3C" strokeWidth="3"/>{!path&&<text x="140" y="55" textAnchor="middle" fill="#75655A">รอข้อมูลจากเซนเซอร์…</text>}</svg></Box>;
}
