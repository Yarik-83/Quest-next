'use client'

import { IGenre } from "@/app/quests/page";
import Link from "next/link";
import { useSearchParams } from "next/navigation";



interface IBtnSet {
  btnList: IGenre[];
}

export default function ButtonSet(props: IBtnSet): React.ReactElement {

  const { btnList } = props;
  const searchParams = useSearchParams();
  const activeGenreId = searchParams.get('genreId');

  const btnItem = btnList.map((item, index) => {
    const URL = (item.name !== "Всі ігри") ? `/quests/?genreId=${item.id}` : `/quests`;

    const isActive =
      item.name === "Всі ігри"
        ? !activeGenreId
        : activeGenreId === String(item.id);


    return <li className=" inset-shadow-sm border-2 border-r-1 border-[#615E5C] first:rounded-l-3xl last:rounded-r-3xl last:border-r-2 overflow-hidden h-9 "
      key={index}><Link href={URL} className={
        isActive 
        ? " bg-[#FEC432] text-[#514321] px-7 h-9 flex items-center tracking-wider " 
        : " bg-[#D9D9D91A] text-[#E5E5E5] px-7 h-9 flex items-center tracking-wider"
      }>{item.name}</Link ></li>
  })
  return (
    <ul className="flex mb-15 ">
      {btnItem}
    </ul>
  );
};
