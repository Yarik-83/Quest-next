import { channel } from "diagnostics_channel";
import TimerIcon from "./icons/TimerIcon";
import { Children } from "react";

interface InfiItemProps {
  text: string,
  children: React.ReactNode
}

export default function InfoItem({ text, children }: InfiItemProps) {
  return (
    <div className=" flex gap-2 text-[#FEC432] " >
      {children}
      {text}
    </div>
  )
}
