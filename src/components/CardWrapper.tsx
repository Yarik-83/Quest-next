import { JSX } from "react"
import QuestCard from "./QuestCard"
import { IQuest } from "@/interface"


interface WrapProps {
  quests: IQuest[]
}



export default function CardWrapper({ quests }: WrapProps): JSX.Element {


  return (
    <div className=" flex flex-wrap gap-y-5 gap-x-6 w-full " >
      {quests.map((card, index) => (
        <QuestCard key={index}  quest={card}/> 
      ))}
    </div> 
  )
}
