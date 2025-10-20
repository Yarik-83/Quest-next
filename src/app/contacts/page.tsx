

import ContactsBloc from '@/components/ContactsBloc';
import Map from '@/components/Map'

import React from 'react'

export default function Contacts() {
  return (
    <div className="w-full h-192 bg-[url('/main-bg.jpg')]  ">
      <div className="mx-35  mt-30.5 " >
        <p className=" text-[#F2890F] mb-3" >Ігри у Львові</p>
        <h2 className="text-[64px] text-[#FFFFFF] font-extrabold mb-7 " >Контакти</h2>
        <div className="w-270 h-75 flex justify-between ">
          <ContactsBloc />
          <Map />
        </div>
      </div>
    </div>
  );
}

