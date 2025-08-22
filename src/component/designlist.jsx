
function Designlist(props){
          return<>
          <div className="w-[300px] h-[550px] bg-secondColor text-primaryColor   mt-8 ">
                    <img className="w-[300px] h-[300px] " src={props.img} alt="" />
                    <div className="px-5">
                              <h1 className="text-2xl font-semibold">{props.name}</h1>
                              <div className="">
                              <p className="text-2xl">{props.specialist}</p>
                              <p>To stay informed about your health, see a doctor who is right for you.</p>
                              <p className="text-2xl">number <span>${props.number}</span></p>
                              </div>
                              <button className="px-5 py-2 bg-primaryColor text-secondColor rounded-xl mt-5">Order number</button>
                    </div>
          </div>
          
          
          </>
}
export default Designlist


