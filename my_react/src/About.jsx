import { useState } from "react"
function About() {
    const [sanash, sanashniUlash] = useState(0)
    const [box, boxniUlash] = useState(false)
    return (
        <div>
            <button onClick={() => sanashniUlash(sanash + 1)}>
                qoshish
            </button>
            <br />
            <button onClick={() => sanashniUlash(sanash - 1)}>
                ayrish
            </button>
            <p>{sanash}</p>



            <button onClick={() => boxniUlash(!box)}>
                <img className="rounded-full w-[50px] h-[50px] absolute top-[20px] right-[50px] bg-[#999]" src="" alt="" />
            </button>


            {box ? <div className="absolute right-[40px] w-[331px] h-[520px] rounded-[15px] border-[2px] border-[#ffffff] bg-[#202020]">
                <div className="text-white ml-[15px] w-[300px] mt-[15px] h-[140px] bg-[#333]">
                    <img className="w-[50px] absolute  ml-[125px] m-[20px]  rounded-full" src="" alt="" />
                    <h1 className="absolute top-[100px] left-[138px] text-[14px]">Odilbek</h1>
                    <h1 className="absolute top-[120px] left-[65px] text-[#777] text-[13px]">odilbekabdurahmonov@gmail.com</h1>


                </div>

                <div className="h1 text-white text-[13px] ">
                    <h1 className="mt-[10px] ml-[10px] hover:bg-[#333]"><i class="bi bi-key  p-[10px]"></i> Passwords and avtofill</h1>
                    <h1 className="mt-[10px] ml-[10px] hover:bg-[#333]"><i class="bi bi-google p-[10px]"></i> Manage your Google Account</h1>
                    <h1 className="mt-[10px] ml-[10px] hover:bg-[#333]"><i class="bi bi-pencil p-[10px]"></i> Customize profile</h1>
                    <h1 className="mt-[10px] ml-[5px] hover:bg-[#333]"><i class="bi bi-arrow-repeat p-[15px]"></i>sync in on</h1>
                </div>


                <div className="border border-[#777] mt-[10px]"></div>
                <h1 className="text-white text-[12px] mt-[20px] ml-[20px] font-bold">Other Chrome profiles</h1>

                <div className="user text-[13px] text-white flex mt-[10px] hover:bg-[#333] p-[5px]">
                    <img className="w-[20px] rounded-full ml-[18px] mr-[10px] " src="" alt="" />
                    <h1>odilbek</h1>
                </div>


                <div className="user text-[13px] text-white flex mt-[0px] hover:bg-[#333] p-[5px]">
                    <img className="w-[20px] rounded-full ml-[18px] mr-[10px] " src="" alt="" />
                    <h1>odilbek</h1>
                </div>
                <div className="border border-[#777] mt-[10px]"></div>
                <div className="user">
                    <img className="ml-[25px] mt-[10px]" width="18" height="20" src="https://img.icons8.com/fluency-systems-regular/48/FFFFFF/add-user-male--v1.png" alt="add-user-male--v1" />\
                    <h1 className="text-white mt-[-40px] ml-[55px] text-[13px]">Add chrome profile</h1>
                    <img className="ml-[23px] mt-[5px] " width="18" height="24" src="https://img.icons8.com/forma-regular/24/FFFFFF/rectangle--v2.png" alt="rectangle--v2" />
                    <h1 className="text-white mt-[-18px] ml-[55px] text-[13px]">Open Guest profile</h1>
                    <img className="ml-[25px] mt-[5px]" width="18" height="48" src="https://img.icons8.com/fluency-systems-regular/48/FFFFFF/user-settings.png" alt="user-settings" />
                    <h1 className="text-white mt-[-18px] ml-[55px] text-[13px]">Manage Chrome profile</h1>
                </div>
            </div> : null}
        </div>
    )
}
export default About