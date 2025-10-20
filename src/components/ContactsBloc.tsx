import ContactsBlocItem from "./ContactsBlocItem";



export default function ContactsBloc() {
  
  return (
    <div className="flex flex-col gap-6.5 text-[#E5E5E5] justify-between ml-6 mr-53 " >
      <ContactsBlocItem title='Адреса' >
        <p className='font-medium ' >Львів</p>
        <p className='font-medium ' >Львів,Площа Ринок, 3Б</p>
      </ContactsBlocItem>
      <ContactsBlocItem title='Години роботи' >
        <p className='font-medium ' >Щоденно, з 9:00 до 20:00</p>
      </ContactsBlocItem>
      <ContactsBlocItem title='Телефон'>
        <p className='font-medium ' >+38 (050) 555-99-55</p>
      </ContactsBlocItem>
      <ContactsBlocItem title='E-mail' >
        <p className='font-medium ' >lviv.games@game.ua</p>
      </ContactsBlocItem>
    </div>
  )
}
