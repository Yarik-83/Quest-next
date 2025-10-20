
'use client'

import MyButton from "@/components/MyButton";
import { zodResolver } from "@hookform/resolvers/zod";
import { usePathname, useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { SubmitHandler, useForm } from "react-hook-form";
import z from "zod";
import Cookies from "js-cookie"
import ErrorPopup from "@/components/ErrorPopup";
import { useState } from "react";
import Link from "next/link";

const baseUrl = process.env.NEXT_PUBLIC_API_URL;

export default function SignIn() {

  const searchBy = useSearchParams().get('by');
  const router = useRouter();
  const patheName = usePathname()
  const [errorMessage, setErrorMessage] = useState('');


  const shema =
    searchBy === "phone"
      ? z.object({
        code: z
          .string()
          .min(6, { message: "Код має містити 6 цифри" })
          .max(6, { message: "Код має містити 6 цифри" })
          .regex(/^\d+$/, "Тільки цифри"),
      })
      : z.object({
        email: z.email({ message: "Не коректний email" }),
        password: z.string().min(5, { message: "Не менше 5 символів" }),
      });

  type TypeData = z.infer<typeof shema>;

  const { register, handleSubmit, formState: { errors }, reset } = useForm<TypeData>({
    resolver: zodResolver(shema),
  })

  const URL = searchBy === 'login' ? `${baseUrl}/auth/signIn` : `${baseUrl}/auth/otp-verify`

  const onSubmit: SubmitHandler<TypeData> = async (data) => {

    try {
      const res = await fetch(URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      })

      if (!res.ok) {
        reset()
        if (res.status === 401) {
          throw new Error(`Не вірний код. Спробуйте ще!`)
        } else if (res.status === 410) {
          throw new Error(`Час на запит сплив!`)
        } else {
          throw new Error(`${res.statusText}: ${res.status} `)
        }
      }
      const result = await res.json()
      Cookies.set('access_token', result.token)
      reset()
      setErrorMessage('')
      router.push("/quests")
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message)
      }
    }
  }

  const inputStyle = 'w-[400px] h-13 bg-[#313131] rounded-md text-[#A6A6A6] text-lg mb-9 pl-2'
  return (
    <>
      <div className="flex justify-center items-center w-full h-192 bg-[url('/main-bg.jpg')]  " >
        <div className="w-[480px] min-h-[568px] bg-[#141414] rounded-[20px] mt-14  flex-col flex-none px-8 pt-8 pb-3 relative " >

          <div className="flex flex-col items-center " >
            <h3 className=" font-extrabold text-[40px] text-[#FFFFFF] leading-[120%] pb-7" > Вхід</h3>

            <form onSubmit={handleSubmit(onSubmit)} className=" flex flex-col items-center " >
              {searchBy === 'phone'
                ?
                <> <input {...register('code')} className={inputStyle} placeholder="Введіть код з СМС" name="code" />
                  {'code' in errors && errors.code ? <div className=' h-9 text-[#FEC432] text-base'>{errors.code.message}</div> : <div className='h-9'></div>}
                </>
                : <>
                  <input {...register('email')} className={inputStyle} placeholder="Електронна пошта" name="email" />
                  {'email' in errors && errors.email ? <div className=' h-9 text-[#FEC432] text-base'>{errors.email.message}</div> : <div className='h-9'></div>}
                  <input {...register('password')} className={inputStyle} placeholder="Пароль" name="password" />
                  {'password' in errors && errors.password ? <div className=' h-9 text-[#FEC432] text-base'>{errors.password.message}</div> : <div className='h-9'></div>}
                </>
              }
              <MyButton text="Відправити" size="229px" type="submit" className=" absolute bottom-10 " />
            </form>
            <p className=" text-base absolute bottom-[100px] mx-auto " >Не маєте облікового запису? <Link className="text-[#F2890F] font-bold" href="/sign-up?by=login">Зареєструватися</Link></p>
          </div>
        </div>
      </div>
      {errorMessage && <ErrorPopup setState={setErrorMessage} message={errorMessage} />}
    </>
  )
}
