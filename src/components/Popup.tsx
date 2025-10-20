'use client'

import React, { ReactNode, useEffect, useState } from "react"
import { useStore } from "../store/useStore"
import { Controller, FormProvider, useForm, SubmitHandler } from "react-hook-form";
import CloseDownIcon from "./icons/CloseDownIcon"
import { zodResolver } from "@hookform/resolvers/zod";
import MyButton from "./MyButton"
import { useRouter, useSearchParams } from "next/navigation"
import * as z from "zod";
import { phone } from 'phone';
// import {
//   useQuery,
//   useMutation,
//   useQueryClient,
//   QueryClient,
//   QueryClientProvider,
// } from '@tanstack/react-query'
const baseUrl = process.env.NEXT_PUBLIC_API_URL

interface IPopupProps {
  children: ReactNode,
  title: string,
  btntext: string,
}

const isValidPhoneNum = (num: string) => {
  const phoneNum = phone(num, { country: 'UA' })
  console.log(phoneNum.phoneNumber);
  return phoneNum.isValid ? phoneNum.phoneNumber : ''
}


export default function Popup({ children, title, btntext, }: IPopupProps): React.ReactElement {

  const router = useRouter()
  const search = useSearchParams()
  const searchBy = search.get('by')
  // const queryClient = useQueryClient()

  const shema = z.object({
    name: z.string().min(2, { message: "Не менше 2 символів" }).max(20, { message: "Не більше 20 символів" }),
    phone: z.string().regex(/^\+?\d+$/, "Не коректний номер").refine((num) => isValidPhoneNum(num), { error: "Не коректний номер" }),
    players: z.string().regex(/^\d+$/, 'Тільки цифри'),
  })

  type TypeFormData = z.infer<typeof shema>;

  const metods = useForm<TypeFormData>({
    resolver: zodResolver(shema)
  })

  const { handleSubmit, formState: { errors }, } = metods

  const onSubmit: SubmitHandler<TypeFormData> = async (data) => {

    const res = await fetch(`${baseUrl}/auth/signUp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    })
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`)
    }
    const result = await res.json()
    console.log(result);
  // This logic dosn't finish. Need to finish
  }


  const closePopup = () => {
    router.back()
  }

  useEffect(() => {
    const eventKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closePopup()
      }
    }
    document.addEventListener("keydown", eventKeyDown)
    return () => {
      document.removeEventListener("keydown", eventKeyDown)
    }
  }, [closePopup])

  const btnStyle = 'mx-auto'

  return (
    <div className="w-[1366px] h-[769px] flex justify-center items-start absolute top-0 left-0 backdrop-blur-sm" >
      <div className="w-[480px] min-h-[568px] bg-[#141414] rounded-[20px] mt-14  flex-col flex-none px-8 pt-8 pb-3 " >
        <div className="flex flex-row-reverse mb-6" >
          <CloseDownIcon color='#A6A6A6' click={closePopup} />
        </div>
        <div className="flex flex-col" >
          <h3 className=" font-extrabold text-[40px] text-[#FFFFFF] leading-[120%] pb-7" > {title} </h3>
          <FormProvider {...metods}>
            <form action='' onSubmit={handleSubmit(onSubmit)} className=" flex flex-col gap-3 ">
              {children}
              <div className="flex flex-wrap gap-6" >
                <input type="checkbox" className=" appearance-none bg-[#313131] w-4 h-4 rounded-sm checked:bg-[#FEC432] self-center " />
                <p className="w-[350px] text-[#FFFFFF] " >Погоджуюсь з <span className=" underline underline-offset-2 text-[#FFFFFF] " >правилами обробки персональних даних</span> та <span className=" text-[#FFFFFF] underline underline-offset-2 " >угодою користувачів</span></p>
                <MyButton text={btntext} size="229px" className={btnStyle} type="submit" />
              </div>
            </form>
          </FormProvider>
        </div>
      </div>
    </div>
  )
}
