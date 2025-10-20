'use client'

import { INavLik } from "@/interface"
import Link from "next/link"
import { usePathname } from "next/navigation"

type NavListProps = {
  list: INavLik[],
}

export default function NavList({ list }: NavListProps) {

  const path = usePathname()

  return (

    <ul className="flex justify-between gap-12.5 relative left-10">
      {list.map((item, index) => {
        const isActive = item.href === path
       
        return (
          <li key={index} className={isActive? "text-[#FEC432]" : ""}>
            <Link href={item.href} className="" >{item.lable}</Link>
          </li>
        )
      }
      )}
    </ul>
  )
}
