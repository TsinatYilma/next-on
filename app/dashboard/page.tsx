"use client"
import Image from 'next/image'
import { MagnifyingGlassIcon, UserIcon, PlusCircleIcon, FunnelIcon } from '@heroicons/react/24/outline';


export default function Page({ placeholder }: { placeholder: string }) {
  return (
  <div className="h-screen mb-10  relative  text-white flex flex-col">
    <div className="flex justify-between items-center p-2">
      <div className="">
        <h1 className="font-semibold text-2xl text-cyan-500">Users</h1>
      </div>
      <div className="flex gap-2 items-center">
        <div className="flex  border-[0.15px] border-gray-700 gap-2  bg-black items-center">
          <FunnelIcon className='w-5 h-5 text-gray-400'/>
          <p className="">Filter</p>
        </div>
        <div className=" relative ">
        <label htmlFor="search" className="sr-only">
        Search
      </label>
      <input
        className="block rounded-md py-[4px] sm:py-[6px] pl-8 text-sm  placeholder:text-gray-500 w-[392px] sm:h-[30px] sm:max-w-[350px]  md:w-[350px] outline-2 outline-gray-300   bg-transparent"
        placeholder={"search user"}
        onChange={(e)=>{
          //handleSearch(e.target.value)
        }}
        //defaultValue={searchParams.get('query')?.toString()}
      />
      <MagnifyingGlassIcon className="absolute left-1  top-1/2 `h-[18px] w-[18px] -translate-y-1/2 text-white-500" />
      </div>
      <UserIcon className='h-[25px] w-[25px] text-cyan-400'/>
      </div>
    </div>
    <div className="flex justify-between px-2 py-5">
      <div className="flex gap-2">
        <div className="flex items-center px-2 gap-2 border-[0.25px] bg-black border-gray-700 rounded">
            <Image src={"/allusers.png"} alt='' width={20} height={1}/>
            <p className="">All Users</p>
        </div>
        <div className="flex items-center px-2 gap-2 border-[0.25px] bg-black border-gray-700 rounded">
            <Image src={"/roles.png"} alt='' width={20} height={1}/>
            <p className="">Roles</p>
        </div>
      </div>
      <div className="flex gap-2">
        <div className="flex px-2 py-1 gap-1 items-center border-[0.25px] bg-black border-gray-700 rounded">
          <p className="text-sm">New</p>
          <PlusCircleIcon className='w-5 h-5 text-gray-500 '/>
        </div>
        <div className="flex px-2 py-1 gap-1 items-center border-[0.25px] bg-black border-gray-700 rounded">
          <p className="text-sm">New</p>
          <PlusCircleIcon className='w-5 h-5 text-gray-500 '/>
        </div>
        <div className="flex px-2 py-1 gap-1 items-center border-[0.25px] bg-black border-gray-700 rounded">
          <p className="text-sm">New</p>
          <PlusCircleIcon className='w-5 h-5 text-gray-500 '/>
        </div>
      </div>
    </div>
    <div className="">
    <table className="table-auto text-lg text-gray-300  w-full gap-10">
      <thead>
        <tr className="bg-black-100 mb-8 ">
          <th className=" px-4 py-2 ">Photos</th>
          <th className=" px-4 py-2">Full Name</th>
          <th className=" px-4 py-2">Phone Numbers</th>
          <th className=" px-4 py-2">Email</th>
          <th className=" px-4 py-10">Status</th>
        </tr>
      </thead>
      
      <tbody className='pt-8'>
        {
          [...Array(9)].map((index)=>(
            
            <tr key={index} className='text-sm text-gray-400'>
              <td className=" px-4 py-2  flex justify-center">
                <UserIcon className='h-[25px] w-[25px] text-cyan-400'/>
              </td>
              <td className=" px-4 py-2 text-center">
                <p className="">Jenna Fischer</p>
              </td>
              <td className=" px-4 py-2 text-center ">
                <p className="">jennaFischer@gmail.com</p>
              </td>
              <td className=" px-4 py-2 text-center">
                <p className="|">0938293829</p>
              </td>
              <td className=" px-4 py-2 flex gap-2 justify-center ">
                <Image src={'/online.png'} alt=' ' width={25} height={2}/>
                <p className="">Online</p>
              </td>
           </tr>
          ))
        }
      </tbody>
    </table>
    </div>
    <div className=""></div>
      
    </div>
)}