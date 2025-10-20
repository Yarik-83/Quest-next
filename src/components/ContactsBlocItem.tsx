
interface IContactItem {
  children: React.ReactNode,
  title: string,
}




export default function ContactsBlocItem(props: IContactItem): React.ReactElement {

  const { children, title } = props

  return (
    <div className='flex flex-col gap-2 ' >
      <p className='font-bold text-[#E5E5E5] leading-[140%]' title={title} > {title} </p>
      {children}
    </div>
  )
}
