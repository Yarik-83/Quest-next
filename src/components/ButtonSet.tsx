'use client'

import { useState } from "react";


interface IBtnSet {
  btnList: string[];
}

export default function ButtonSet(props: IBtnSet): React.ReactElement {
  const { btnList } = props

  const [isActive, setActive] = useState(false)

  const getGenre = (e: React.MouseEvent<HTMLButtonElement>, item: string) => {
    const btnText = e.currentTarget.innerText;
    if(btnText === item) {

    }
  }

  const btnItem = btnList.map((item, index) => (
    <li className="border-2 border-[#615E5C] border-r-1 first:rounded-l-3xl last:rounded-r-3xl last:border-r-2 overflow-hidden"
      key={index}><button onClick={(e) => getGenre(e,item)}  className="bg-[#D9D9D91A] text-[#E5E5E5] focus:bg-[#FEC432] px-7 py-2.5">{item}</button ></li>
  ))
  return (
    <ul className="flex mb-15 ">
      {btnItem}
    </ul>
  )
}
