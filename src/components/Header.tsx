import { INavLik } from "@/interface"
import MainLogo from "./icons/MainLogo"
import NavList from "./NavList"


type TypeProps = {
list: INavLik[]
}

export default function Header(props: TypeProps) {

  return (
    <header className=" z-10 w-full flex justify-between absolute top-0 px-8 py-4 " >
      <MainLogo/>
      <NavList list={props.list} />
     <p className=" trext- " >+38 (050) 555-99-55</p>
    </header>
  )
}