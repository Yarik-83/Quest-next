'use client'

import MyButton from "@/components/MyButton";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { SubmitHandler, useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { isValidPhoneNum } from "@/utility";
import { useRouter } from "next/navigation";
import ErrorPopup from "@/components/ErrorPopup";
import { usePathname } from "next/navigation";
import { useState } from "react";

const baseUrl = process.env.NEXT_PUBLIC_API_URL

export default function SignUp() {

  const searchBy = useSearchParams().get('by')
  const router = useRouter()
  const patheName = usePathname()
  const  [errorMessage, setErrorMessage]  = useState('')

  const shema = searchBy
    ? searchBy === 'phone' ? z.object({
      phone: z.string().transform((num) => isValidPhoneNum(num)).refine(((val) => val), { message: "Не коректний номер телефону" }),
    })
      : z.object({
        name: z.string().min(2, { message: "Не менше 2 символів" }).max(20, { message: "Не більше 20 символів" }),
        email: z.email({ message: "Не коректний email" }),
        password: z.string().min(5, { message: "Не менше 5 символів" }),
      }) : z.object({
        name: z.string().min(2, { message: "Не менше 2 символів" }).max(20, { message: "Не більше 20 символів" }),
        phone: z.string().regex(/^\+?\d+$/, "Не коректний номер").refine((num) => isValidPhoneNum(num), { error: "Не коректний номер" }),
        players: z.string().regex(/^\d+$/, 'Тільки цифри'),
      })

  type TypeFormData = z.infer<typeof shema>;

  const { register, handleSubmit, formState: { errors }, reset } = useForm<TypeFormData>({
    resolver: zodResolver(shema),
  })

  const URL = searchBy === 'login'? `${baseUrl}/auth/signUp` : `${baseUrl}/auth/otp-send`;
  const onSubmit: SubmitHandler<TypeFormData> = async (data) => {
    try {
      const res = await fetch(URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      })
      if (!res.ok) {

        if (res.status === 409) {
          throw new Error(`Користувач з таким Email вже існує!`)
        }
        reset()
        throw new Error(`HTTP error! status: ${res.status}`)
      }
      router.replace(`/sign-in?by=${searchBy}`)
      setErrorMessage('')

    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message)
      }
    }
  }

  const queryByPhone = { by: 'phone' }
  const queryByLogin = { by: 'login' }

  const linkStyle = 'w-[calc(50%)] bg-[#A6A6A6]  text-center leading-[48px] text-[black] text-base'
  const linkActiveStyle = 'w-[calc(50%)] bg-[#F2890F] text-center leading-[48px] text-[black] text-base'
  const inputStyle = 'w-[400px] h-13 bg-[#313131] rounded-md text-[#A6A6A6] text-lg9 pl-2'
  return (
    <>
      <div className="flex justify-center items-center w-full h-192 bg-[url('/main-bg.jpg')]  " >
        <div className=" w-[480px] h-[588px] bg-[#141414] rounded-[20px] flex flex-col p-8  relative  " >
          <h3 className=" text-[#FFFFFF] text-[40px] font-extrabold text-center tracking-wider pb-4 " >Реєстрація</h3>
          <div className=" h-12 w-[400px] flex first: rounded-r-2xl last: rounded-l-2xl overflow-hidden mb-12 " >
            <Link  href={{ pathname: '/sign-up', query: queryByLogin }} className={queryByLogin.by === searchBy || searchBy === null ? linkActiveStyle : linkStyle} >За логіном</Link>
            <Link href={{ pathname: '/sign-up', query: queryByPhone }} className={queryByPhone.by === searchBy ? linkActiveStyle : linkStyle} >За телефоном</Link>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className=" flex flex-col items-center " >
            {searchBy === 'phone'
              ?
              <> <input  {...register("phone")} className={inputStyle} placeholder="Номер телефону" name="phone" />
                {'phone' in errors && errors.phone ? <div className=' h-9 text-[#FEC432] text-base'>{errors.phone.message}</div> : <div className='h-9'></div>}
              </>
              : <>
                <input {...register("name")} className={inputStyle} placeholder="Ім'я" name="name" />
                {'name' in errors && errors.name ? <div className=' h-9 text-[#FEC432] text-base '>{errors.name.message}</div> : <div className='h-9'></div>}
                <input {...register("email")} className={inputStyle} placeholder="Електронна пошта" name="email" />
                {'email' in errors && errors.email ? <div className=' h-9 text-[#FEC432] text-base '>{errors.email.message}</div> : <div className='h-9'></div>}
                <input {...register("password")} className={inputStyle} placeholder="Пароль" name="password" />
                {'password' in errors && errors.password ? <div className=' h-9 text-[#FEC432] text-base '>{errors.password.message}</div> : <div className='h-9'></div>}
              </>
            }
            <MyButton text="Відправити" size="229px" type="submit" className=" absolute bottom-10 " />
          </form>
                {searchBy === 'login' || patheName === '/sign-up' && <p className=" text-base absolute bottom-[100px] right-30 " >Маєте обліковий запис? <Link className="text-[#F2890F] font-bold" href="/sign-in?by=login">Увійти</Link></p>}
        </div>
      </div>
      {errorMessage && <ErrorPopup setState={setErrorMessage} message={errorMessage} />}
    </>
  )
}


