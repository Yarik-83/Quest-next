'use server'

const baseUrl = process.env.NEXT_PUBLIC_API_URL

export async function getQuest(){
 return await fetch(`${baseUrl}/genres`,{next: { revalidate: 3600}})
}

export async function authUser(data:{username:string, password: string}){
// add logic to do POST  fetch to backend to auth user
}