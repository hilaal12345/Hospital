import { Link } from "react-router-dom"

function Section3(){
          return <>
          {/* desktop */}
          <div className="hidden sm:block">
           <div className="px-20 flex space-x-96 mt-32">
{/* //https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg?_gl=1*o3ahva*_ga*MjA5Njg4MDM0NC4xNzM4MDM1MDMw*_ga_8JE65Q40S6*czE3NTU1MzUwNDUkbzU1JGcxJHQxNzU1NTM4ODk4JGozNCRsMCRoMA.. */}

          <h1 className=" text-5xl font-semibold">Meet Our Export Doctors</h1>
         <Link to={"/doctor"}><button className="px-14 py-3 rounded-lg shadow-black rounded-lg bg-primaryColor text-secondColor">veiw All</button></Link> 

          </div>
          <div className="flex justify-center space-x-6 mt-20 text-secondColor">
                    <div className="w-[300px] h-[350px] bg-[#00809d] shadow-lg shadow-black rounded-lg px-8  py-4 text-center">
                              <img className="w-[340px] h-[250px] rounded-lg " src="https://images.pexels.com/photos/32351206/pexels-photo-32351206.jpeg?_gl=1*2s3q1z*_ga*MjA5Njg4MDM0NC4xNzM4MDM1MDMw*_ga_8JE65Q40S6*czE3NTU1MzUwNDUkbzU1JGcxJHQxNzU1NTM4OTgzJGoyMiRsMCRoMA.." alt="" />
                              <h1 className="text-3xl font-semibold">Dr Suheyb Aden</h1>
                              <p className=" text-2xl text-center">Dermatologist</p>


                    </div>
                    <div className="w-[300px] h-[350px] bg-[#c1f4ff] shadow-lg shadow-black rounded-lg px-8  py-4 text-center">
                              <img className="w-[340px] h-[250px] rounded-lg " src="https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg?_gl=1*1p6x7cp*_ga*MjA5Njg4MDM0NC4xNzM4MDM1MDMw*_ga_8JE65Q40S6*czE3NTU1Nzc2MTUkbzU2JGcxJHQxNzU1NTc3NjE5JGo1NiRsMCRoMA.." alt="" />
                              <h1 className="text-3xl font-semibold">Dr Bushra Omar</h1>
                              <p className=" text-2xl text-center">Pediatrician</p>


                    </div>
                    <div className="w-[300px] h-[350px] bg-[#00809d] shadow-lg shadow-black rounded-lg px-8  py-4 text-center">
                              <img className="w-[340px] h-[250px] rounded-lg " src="https://images.pexels.com/photos/4989145/pexels-photo-4989145.jpeg?_gl=1*bqj7le*_ga*MjA5Njg4MDM0NC4xNzM4MDM1MDMw*_ga_8JE65Q40S6*czE3NTU1Nzc2MTUkbzU2JGcxJHQxNzU1NTc3NzI0JGoyOSRsMCRoMA.." alt="" />
                              <h1 className="text-3xl font-semibold">Dr. Ibrahim Ali</h1>
                              <p className=" text-2xl text-center">ENT Specialist</p>


                    </div>
                    <div className="w-[300px] h-[350px] bg-[#c4f4ff] shadow-lg shadow-black rounded-lg px-8  py-4 text-center">
                              <img className="w-[340px] h-[250px] rounded-lg " src="https://images.pexels.com/photos/5407253/pexels-photo-5407253.jpeg?_gl=1*1fjjmvy*_ga*MjA5Njg4MDM0NC4xNzM4MDM1MDMw*_ga_8JE65Q40S6*czE3NTU1Nzc2MTUkbzU2JGcxJHQxNzU1NTc3NjU2JGoxOSRsMCRoMA.." alt="" />
                              <h1 className="text-3xl font-semibold">Dr Hana Ahmed</h1>
                              <p className=" text-2xl text-center">Gynecologist</p>


                    </div>


          </div>
          </div>


          {/* mobile */}
          <div className="sm:hidden">
           <div className=" px-3 flex space-x-10 mt-32">

          <h1 className=" text-2xl font-semibold">Meet Our Export Doctors</h1>
          
        <Link to={"/doctor"}><button className="px-10 py-2 rounded-lg shadow-black rounded-lg bg-primaryColor text-secondColor">veiw All</button></Link>

          </div>
          <div className=" space-y-6 mt-20 text-secondColor ml-8">
                    <div className="w-[300px] h-[350px] bg-[#00809d] shadow-lg shadow-black rounded-lg px-8  py-4 text-center">
                              <img className="w-[340px] h-[250px] rounded-lg " src="https://images.pexels.com/photos/32351206/pexels-photo-32351206.jpeg?_gl=1*2s3q1z*_ga*MjA5Njg4MDM0NC4xNzM4MDM1MDMw*_ga_8JE65Q40S6*czE3NTU1MzUwNDUkbzU1JGcxJHQxNzU1NTM4OTgzJGoyMiRsMCRoMA.." alt="" />
                              <h1 className="text-3xl font-semibold">Dr Suheyb Aden</h1>
                              <p className=" text-2xl text-center">Dermatologist</p>


                    </div>
                    <div className="w-[300px] h-[350px] bg-[#c1f4ff] shadow-lg shadow-black rounded-lg px-8  py-4 text-center">
                              <img className="w-[340px] h-[250px] rounded-lg " src="https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg?_gl=1*1p6x7cp*_ga*MjA5Njg4MDM0NC4xNzM4MDM1MDMw*_ga_8JE65Q40S6*czE3NTU1Nzc2MTUkbzU2JGcxJHQxNzU1NTc3NjE5JGo1NiRsMCRoMA.." alt="" />
                              <h1 className="text-3xl font-semibold">Dr Bushra Omar</h1>
                              <p className=" text-2xl text-center">Pediatrician</p>


                    </div>
                    <div className="w-[300px] h-[350px] bg-[#00809d] shadow-lg shadow-black rounded-lg px-8  py-4 text-center">
                              <img className="w-[340px] h-[250px] rounded-lg " src="https://images.pexels.com/photos/4989145/pexels-photo-4989145.jpeg?_gl=1*bqj7le*_ga*MjA5Njg4MDM0NC4xNzM4MDM1MDMw*_ga_8JE65Q40S6*czE3NTU1Nzc2MTUkbzU2JGcxJHQxNzU1NTc3NzI0JGoyOSRsMCRoMA.." alt="" />
                              <h1 className="text-3xl font-semibold">Dr. Ibrahim Ali</h1>
                              <p className=" text-2xl text-center">ENT Specialist</p>


                    </div>
                    <div className="w-[300px] h-[350px] bg-[#c4f4ff] shadow-lg shadow-black rounded-lg px-8  py-4 text-center">
                              <img className="w-[340px] h-[250px] rounded-lg " src="https://images.pexels.com/photos/5407253/pexels-photo-5407253.jpeg?_gl=1*1fjjmvy*_ga*MjA5Njg4MDM0NC4xNzM4MDM1MDMw*_ga_8JE65Q40S6*czE3NTU1Nzc2MTUkbzU2JGcxJHQxNzU1NTc3NjU2JGoxOSRsMCRoMA.." alt="" />
                              <h1 className="text-3xl font-semibold">Dr Hana Ahmed</h1>
                              <p className=" text-2xl text-center">Gynecologist</p>


                    </div>


          </div>
          </div>

          
          </>
}
export default Section3