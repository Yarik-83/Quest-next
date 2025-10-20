'use client'

import { useFormContext, } from 'react-hook-form'



interface ICustomInput {
  type: string,
  placeholder: string,
  name: string,
}

export default function CustomInput({ type, placeholder, name }: ICustomInput) {

  const { register, formState, } = useFormContext()
  const { errors } = formState
 
  return (
    <div>
      <input {...register(name)} required type={type} name={name} placeholder={placeholder} className=" w-100 h-13 bg-[#313131] rounded-md text-[#A6A6A6] pl-6" />
      {errors[name] ? <div className=' h-5 text-[#FEC432]'>{errors[name].message as string}</div> : <div className='h-5'></div>}
    </div>
  )
}


