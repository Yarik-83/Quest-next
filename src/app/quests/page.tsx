
import ButtonSet from "@/components/ButtonSet";
import CardWrapper from "@/components/CardWrapper";
import { getQuest } from "./action";


const baseUrl = process.env.NEXT_PUBLIC_API_URL;

export interface IGenre {
  id: number,
  name: string
}

export default async function HomePage({

  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string }>
}) {
  const { genreId } = await searchParams

  function getUrl() {
    let url = `${baseUrl}/quests`
    if (genreId) {
      url = `${url}?genreId=${genreId}`
    }
    return url
  }

  const data = await fetch(getUrl(), {next: { revalidate: 3600}})
  const quests = await data.json()
  
  const genresData = await getQuest()
  const genres = await genresData.json()
    
  const btnAllGames = {
    name: 'Всі ігри',
  }

  const btnList: IGenre[] = [btnAllGames, ...genres.map((el: IGenre) => {
    return {
      name: el.name,
      id: el.id
    }
  })]

  return (
    <div className="w-full h-192 bg-[url('/main-bg.jpg')]  ">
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

