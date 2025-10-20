import Link from "next/link";

interface ILinkBtnProps {
  text: string,
  href: string,
  style?: React.CSSProperties,
}

export default function MyLinkAsBtn({href,text, style}: ILinkBtnProps)  {
  return (
         <Link href={href} className=" flex justify-center items-center w-[185px] h-[47px] bg-[#FEC432] text-[#270B00] rounded-md  " style={style} >{text}</Link>  
  )
}
