// "use client"


import DividerIcon from "@/components/icons/DividerIcon";
import PlayersIcon from "@/components/icons/PlayersIcon";
import PuzzleIcons from "@/components/icons/PuzzleIcons";
import TimerIcon from "@/components/icons/TimerIcon";
import InfoItem from "@/components/InfoItem";
import MyButton from "@/components/MyButton";
import PopupOrderGame from "@/components/Popup";
// import { useStore } from "@/store/useStore";
// import { Suspense, useEffect } from "react";
// import useSWR from 'swr'
// import { notFound, useParams } from 'next/navigation'
import Spinner from "../../../components/Spinner";
import MyLinkAsBtn from "@/components/MyLinkAsBtn";
import CustomInput from "@/components/CustomInput";

const baseUrl = process.env.NEXT_PUBLIC_API_URL

interface IQuestProps {
  params: Promise<{ id: string }>,
  searchParams: Promise<{ [key: string]: string }>
}

export default async function QuestPage({ params, searchParams }: IQuestProps) {

  const { id } = await params
  const { openPop } = await searchParams;
  const URL = `${baseUrl}/quests/${id}`

  const res = await fetch(URL,)
  const data = await res.json()
  const urlForOpenPopup = `?openPop=${true}`

  return (
    <div style={{
      backgroundImage: `url(${data.picture})`,
      backgroundSize: 'cover',
    }} className="w-[1366px] h-[768px] relative" >
      <div className="flex flex-col w-141  ml-147 mt-25  " >
        <p className="text-[#F2890F] mb-2" > {data.genre} </p>
        <h2 className="text-[92px] text-[#FFFFFF] font-black leading-[95%] mb-10" > {data.title} </h2>
        <div className="ml-11.5 flex flex-col "  >
          <div className="flex gap-6 mb-6.5  " >
            <InfoItem text={data.time}>
              <TimerIcon color="#FEC432" />
            </InfoItem>
            <DividerIcon color="#FEC432" />
            <InfoItem text={data.people}>
              <PlayersIcon color="#FEC432" />
            </InfoItem>
            <DividerIcon color="#FEC432" />
            <InfoItem text={data.level}>
              <PuzzleIcons color="#FEC432" />
            </InfoItem>
          </div>
          <p className="text-[#E5E5E5] font-medium text-[15px] mb-10 leading-[150%] " >{data.description}</p>
          < MyLinkAsBtn href={urlForOpenPopup} text="Взяти участь" />
        </div>
      </div>
      {openPop && <PopupOrderGame title="Заявка на гру" btntext="Відправити заявку" >
         <CustomInput type="text" placeholder="Ваше ім’я" name="name" />
            <CustomInput type="tel" placeholder="Ваш номер телефону" name="phone" />
            <CustomInput type="text" placeholder="Кількість гравців" name="players" />
        </PopupOrderGame>}
    </div>
  )
}
