
'use client'

import { ButtonHTMLAttributes } from "react"

interface IButonProps {
  text: string,
  size: string,
  className?: string,
  click?: (e: any) => void,
  submit?: (e: any) => void,
  type: ButtonHTMLAttributes<HTMLButtonElement>['type']
}

export default function MyButton({ className, text, size, type, click, submit }: IButonProps) {

  return (
    <button style={{
      backgroundColor: '#FEC432',
      color: "#270B00",
      height: '47px',
      width: size,
      borderRadius: '6px',
    }} onClick={click} onSubmit={submit} className={className}  type={type} >{text}</button>
  )
}
