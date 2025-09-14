

import ButtonSet from "@/components/ButtonSet";
import CardWrapper from "@/components/CardWrapper";
import { IQuest } from "@/interface";
const URL = process.env.NEXT_PUBLIC_API_URL;


export default async function HomePage() {


  let data = await fetch(`${URL}/quests`)
  let quests = await data.json()
  
  const btnList: string[] = ['Всі ігри', ... Array.from(new Set<string>( quests.map((q:IQuest)=>(
    q.genre[0]
  ))  ))]  


  return (
    <div className="w-full h-192 bg-[url('/many-bg.jpg')]  ">
      <div className="mx-35  mt-30.5 " >
        <p className=" text-[#F2890F] mb-3" >Ігри у Львові</p>
        <h2 className="text-[64px] text-[#FFFFFF] font-extrabold mb-12.5 " >В яку гру зіграємо?</h2>
        <ButtonSet btnList={btnList} />
        <div className="w-270 h-90 overflow-y-auto no-scrollbar scrollbar-none  ">
          <CardWrapper quests={quests} />
        </div>
      </div>
    </div>
  );
}
