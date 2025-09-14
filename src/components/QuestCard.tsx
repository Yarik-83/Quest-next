

import { IQuest } from "@/interface"
import PlayersIcon from "./icons/PlayersIcon";
import DividerIcon from "./icons/DividerIcon";
import PuzzleIcons from "./icons/PuzzleIcons";
import Link from "next/link";


type TypeProps = {
  quest: IQuest;
}


export default function QuestCard(props: TypeProps) {
  const { quest } = props

  const firstLetter = quest.title.at(0)
  const subTitle = `${firstLetter}${quest.title.substring(1).toLowerCase()}`

  return (
    <Link style={{
      backgroundImage: `url(${quest.picture})`,
      backgroundSize: 'cover',
      width: '344px',
      height: '232px',
      position: 'relative',
      borderRadius: '16px',
    }} href={''} >
      <div className="absolute right-8 bottom-4 flex flex-col items-end ">
        <h4 className=" text-2xl font-bold text-[#FFFFFF] pb-4 " > {subTitle} </h4>
        <div className=" flex gap-2.5 ">
          <PlayersIcon />
          <span> {quest.people} </span>
          <DividerIcon />
          <PuzzleIcons />
          <span> {quest.level} </span>
        </div>
      </div>
    </Link>

  )
}
