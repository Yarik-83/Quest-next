'use client'
import React, { useEffect } from 'react'
import CloseDownIcon from './icons/CloseDownIcon'
import {useRouter} from 'next/navigation';

type ErrPropsType = {
message: string;
stete?: string;
setState: (mes: string)=> void;
}

export default function ErrorPopup({message, setState}: ErrPropsType) {
  const router = useRouter()

  const closePopup = () => {
  setState('')
  if(message.startsWith('Bad') )router.replace('/sign-up')
  }

  useEffect(() => {
    const eventKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closePopup()
      }
    }
    document.addEventListener("keydown", eventKeyDown)
    return () => {
      document.removeEventListener("keydown", eventKeyDown)
    }
  }
  )

  return (
    <div className="w-[1366px] h-[769px] flex justify-center items-center absolute top-0 left-0 backdrop-blur-sm" >
      <div className="  min-w-[480px] max-w-[600px] w-auto  min-h-[100px] bg-[#1c1a1a] rounded-[20px] break-words border-2 border-[#F2890F] relative flex flex-col p-8 " >
        <div className=' h-8 ' >
           <CloseDownIcon color='#A6A6A6' click={closePopup} style={{position: 'absolute',top: 0, right: 0, margin: '15px'}} />
        </div>
        <h3 className=' text-[#FEC432] text-2xl font-bold text-center ' >{message}</h3>
      </div>
    </div>
  )
}
