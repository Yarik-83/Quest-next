import { MouseEventHandler } from "react";

 interface ICloseIconProps {
  color: string,
  style?: React.CSSProperties,
  click: ()=>void,
 }

export default function CloseDownIcon({color, style, click}: ICloseIconProps) {


  return (

  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" onClick={click} style={style} >
  <path d="M1 15L15 1.00003" stroke={color} strokeWidth="2"/>
  <path d="M1 1L15 15" stroke={color} strokeWidth="2"/>
  </svg>
  )
}
