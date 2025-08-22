
import { useState } from "react"
import Designlist from "../component/designlist"
import { Data } from "../component/Data"


function Doctorspage() {
          
  const [search, setSearch] = useState("")
  const [specialist, setSpecialist] = useState("")

  const filteredData = Data.filter((xog) => {
    const searchdata =
      xog.name.toLowerCase().includes(search.toLowerCase()) ||
      xog.specialist.toLowerCase().includes(search.toLowerCase())

    const isSelectedSpecialist = specialist ? xog.specialist === specialist : true

    return searchdata && isSelectedSpecialist
  })

  return (
    <>
    {/* desktop */}
    <div className="hidden sm:block">
    
      <div className="flex gap-20 mx-40 mt-20">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-80 h-10 bg-primaryColor text-secondColor rounded-lg pl-3 text-2xl"
          type="text"
          placeholder="Doctors"
        />
        <div className="text-2xl text-primaryColor space-x-10">
          <input name="specialist" onChange={() => setSpecialist("")} type="radio" /> All
          <input name="specialist" onChange={() => setSpecialist("Neurologist")} type="radio" /> Neurologist
          <input name="specialist" onChange={() => setSpecialist("Cardiologist")} type="radio" /> Cardiologist
          <input name="specialist" onChange={() => setSpecialist("Dermatologist")} type="radio" /> Dermatologist
          <input name="specialist" onChange={() => setSpecialist("Pediatrician")} type="radio" /> Pediatrician
        </div>
      </div>

      <div className="grid grid-cols-4 px-10 space-y-8">
        {filteredData.map((item, index) => (
          <Designlist
            key={index}
            img={item.img}
            name={item.name}
            specialist={item.specialist}
            number={item.price}
          />
        ))}
      </div>
      </div>

      {/* mobile */}
      <div className="sm:hidden">
      <div className=" px-6 mt-20">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-80 h-10 bg-primaryColor text-secondColor  rounded-lg pl-3 text-2xl"
          type="text"
          placeholder="Doctors"
        />
        <div className="  text-3xl text-primaryColor font-medium grid grid-cols-2 space-y-3  mr-32 mt-5  ">
        {/* <div className="text-2xl space-y-3 -space-x-10 grid grid-cols-2 mr-10 mt-5 "> */}
                    
          <input name="specialist" onChange={() => setSpecialist("")} type="radio" /> All
          <input name="specialist" onChange={() => setSpecialist("Neurologist")} type="radio" /> Neurologist
          <input name="specialist" onChange={() => setSpecialist("Cardiologist")} type="radio" /> Cardiologist
          <input name="specialist" onChange={() => setSpecialist("Dermatologist")} type="radio" /> Dermatologist
          <input name="specialist" onChange={() => setSpecialist("Pediatrician")} type="radio" /> Pediatrician
        </div>
      </div>

      <div className="grid grid-cols-1 px-10 space-y-8">
        {filteredData.map((item, index) => (
          <Designlist
            key={index}
            img={item.img}
            name={item.name}
            specialist={item.specialist}
            number={item.price}
          />
        ))}
      </div>
      </div>
    </>
    
  )
}
export default Doctorspage
