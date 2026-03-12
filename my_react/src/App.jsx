import './App.css'
import Home from './Home'
import About from './About'
import Ola from './ola'
import { Routes, Route, Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

function App() {

  return (
    <>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/ola" element={<Ola />} />
      </Routes>

      <div className="bg-[#123255]  text-white">
        <nav className="relative z-50 flex items-center justify-between px-[16px] py-[12px] lg:px-[32px] max-w-7xl mx-auto">
          <div>
            <img src="https://cambridgeonline.uz/images/logo-white.svg" alt="Cambridge" className="h-[32px] md:h-[40px]" />
          </div>

          <div className="hidden lg:flex items-center space-x-[24px] text-[#757880]">
            <button className="font-bold hover:text-white transition">Courses</button>
            <button className="font-bold hover:text-white transition">Branches</button>
            <button className="font-bold hover:text-white transition">Career</button>
            <button className="font-bold hover:text-white transition">IELTS Mock</button>
            <button className="font-bold hover:text-white transition">Check certificate</button>
          </div>

          <div className="flex items-center space-x-[8px] sm:space-x-[16px]">
            <button className="hidden sm:flex items-center text-sm font-medium">
              <img src="https://img.freepik.com/premium-vector/vector-illustration-historical-timeline-flag-great-britain-from-1707-1800_731533-1837.jpg?semt=ais_user_personalization&w=740&q=80" alt="EN" className="w-[20px] h-[12px] rounded mr-[4px]"
              />Eng <i className="bi bi-chevron-down ml-[4px]"></i></button>

            <button className="hidden sm:block bg-[#1DABF2] px-[16px] py-[8px] rounded-[8px] text-sm font-medium hover:shadow-lg hover:shadow-blue-500/50 transition">Public offer</button>

            <button className="bg-[#F8A700] px-[16px] py-[8px] rounded-[8px] text-sm font-medium transition hover:shadow-[0px_5px_8px_1px_rgba(248,167,0,0.44)] ">Log in</button>

            <button className="text-[24px] text-[#757880] hover:text-white transition"><i className="bi bi-brightness-low-fill"></i></button>
          </div>
        </nav>

        <div className="px-[16px] max-w-7xl mx-auto mt-[32px] md:mt-[48px]">
          <section className="flex flex-col-reverse md:flex-row items-center gap-[32px] md:gap-[48px]">
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-[36px] sm:text-[48px] md:text-[64px] font-bold leading-tight">
                We don't just teach English, <br className="hidden sm:block" />
                we change people's lives!
              </h1>
              <p className="text-[#757880] text-[16px] sm:text-[18px] mt-[16px] max-w-lg mx-auto md:mx-0">
                In 11 years, Cambridge has contributed to the change of the lives of more than 100 000 young people
              </p>
              <button className="mt-[24px] bg-[#129EFA] px-[32px] py-[16px] rounded-[8px] text-[18px] font-medium hover:shadow-xl hover:shadow-blue-500/50 transition flex items-center gap-[8px] mx-auto md:mx-0">
                Sign up for first lesson <i className="bi bi-stars"></i>
              </button>
            </div>
            <div className="flex-1 flex justify-center">
              <img
                src="https://cambridgeonline.uz/_ipx/f_webp/images/new-books.png"
                alt="Books"
                className="w-full max-w-md md:max-w-full h-auto"
              />
            </div>
          </section>
          <section className="mt-[64px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px]">
            <div className="bg-[#292D39] rounded-[16px] p-[20px] relative hover:bg-[#129EFA] transition cursor-pointer">
              <div className="w-[16px] h-[16px] bg-[#129EFA] rounded-full absolute top-[16px] right-[16px]"></div>
              <h2 className="text-[36px] font-bold">11+</h2>
              <p className="text-[#757880] text-[14px]">years of experience</p>
            </div>
            <div className="bg-[#292D39] rounded-[16px] p-[20px] relative hover:bg-[#ED500D] transition cursor-pointer">
              <div className="w-[16px] h-[16px] bg-[#ED500D] rounded-full absolute top-[16px] right-[16px]"></div>
              <h2 className="text-[36px] font-bold">100,000+</h2>
              <p className="text-[#757880] text-[14px]">students who have learned ENGLISH</p>
            </div>
            <div className="bg-[#292D39] rounded-[16px] p-[20px] relative hover:bg-[#F69800] transition cursor-pointer">
              <div className="w-[16px] h-[16px] bg-[#F69800] rounded-full absolute top-[16px] right-[16px]"></div>
              <h2 className="text-[36px] font-bold">14</h2>
              <p className="text-[#757880] text-[14px]">number of branches throught Uzbekistan</p>
            </div>
            <div className="bg-[#292D39] rounded-[16px] p-[20px] relative hover:bg-[#4DAD15] transition cursor-pointer">
              <div className="w-[16px] h-[16px] bg-[#4DAD15] rounded-full absolute top-[16px] right-[16px]"></div>
              <h2 className="text-[36px] font-bold">500+</h2>
              <p className="text-[#757880] text-[14px]">the number of employees in Cambridge</p>
            </div>
          </section>
        </div>























        <div className="odilbek-1 container mx-auto p-4 lg:px-0">


          <div className="mt-10 lg:mt-0">
            <h1 className='mb-[10px] mt-[50px] text-center text-[32px] lg:text-[48px] font-bold '>Why are people choosing us?</h1>
            <p className='text-center text-[16px] lg:text-[20px] text-[#CCD0D9] mb-[20px]'>Cambridge English Learning Centre has been teaching English to young <br className="hidden lg:block" />  people since 2014 and has 14 branches as of now </p>
          </div>

          <div className="lg:ml-[190px] ">
            <div className="alo flex flex-col lg:flex-row">
              <div className="p-[25px] mt-[14px] w-full lg:w-[376px] bg-[#292D39] rounded-[20px]  lg:h-[278px] ">
                <img src="https://cambridgeonline.uz/_ipx/w_600/images/icons/support.svg" alt="" />
                <h3 className='text-[30px] mt-[10px]'>Free second teacher</h3>
                <p className='text-[#94969C] text-sm lg:text-base mt-[10px]'>If you have not been able to understand the topic well, assistant teachers will always be by your side and help you with any questions you want.</p>
              </div>

              <div className="ml-0 lg:ml-[15px] mt-[15px] p-[24px] w-full lg:w-[364px] bg-[#292D39] rounded-[20px]  lg:h-[600px]">
                <img className='w-full lg:w-[286px] h-auto lg:h-[294] m-0 lg:m-[0_15px] mb-[30px] lg:mb-[50px]' src="https://cambridgeonline.uz/_ipx/w_600/images/teachers-list.png" alt="" />
                <h3 className='text-[30px] mt-6 lg:mt-[100px] '>Experienced teachers</h3>
                <p className='text-[#94969C] text-sm lg:text-base mt-[10px]'>Each teacher has completed special training courses. Our highly respected teachers have IELTS results up to 9.0.</p>
              </div>
            </div>

            <div className="mt-4 lg:mt-[-310px] p-[25px] w-full lg:w-[376px] bg-[#292D39] rounded-[20px]  lg:h-[306px]">
              <img src="https://cambridgeonline.uz/_ipx/w_600/images/icons/test.svg" alt="" />
              <h3 className='text-[30px] mt-[10px]'>Test Center</h3>
              <p className='text-[#94969C] text-sm lg:text-base mt-[10px]'>We have a separate test center where you can take both the MOCK exams and the real IELTS exam. You read it correctly, you can take the real IELTS exam in Cambridge.</p>
            </div>

            <div className="ml-0 lg:ml-[770px] mt-4 lg:mt-[-610px]">
              <div className="mol mt-[15px] p-[25px] w-full lg:w-[376px] bg-[#292D39] rounded-[20px]  lg:h-[278px]">
                <img src="https://cambridgeonline.uz/_ipx/w_600/images/icons/event.svg" alt="" />
                <h3 className='text-[30px] mt-[10px]'>Free Events</h3>
                <p className='text-[#94969C] text-sm lg:text-base mt-[10px]'>Tennis, golf, mafia, cinema, chat with celebrities and unforgettable trips, all of which are completely free for Cambridge students.</p>
              </div>

              <div className="mt-[15px] p-[25px] w-full lg:w-[376px] bg-[#292D39] rounded-[20px] lg:h-[305px]">
                <img src="https://cambridgeonline.uz/_ipx/w_600/images/icons/co-working.svg" alt="" />
                <h3 className='text-[30px] mt-[5px]'>Co-working zones</h3>
                <p className='text-[#94969C] text-sm lg:text-base mt-[5px]'>In each branch, there are special co-working zones for our students. Here you can study English freely outside of classes or have lessons with an support teacher.</p>
              </div>
            </div>
          </div>




          <div className="flex flex-col lg:flex-row w-full lg:w-[1130px] p-[25px] mb-[50px] h-auto lg:h-[306px] bg-[#292D39] ml-0 lg:ml-[200px] rounded-[20px] mt-[25px]">
            <div className="p-[px] w-full lg:w-[576px]">
              <img className='mt-[20px] mb-[30px]' src="https://cambridgeonline.uz/_ipx/w_600/images/icons/icon-bag.svg" alt="" />
              <div className="flex">
                <a className='text-[24px] lg:text-[30px] font-bold flex mt-[-10px] lg:mt-[-20px] mr-[10px]' href="#"> Be Student program </a>
                <svg className='' width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13 1L1 13" stroke="#CE5198" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path><path d="M2.19995 1H13V11.8" stroke="#CE5198" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
              </div>
              <p className='text-[#94969C] mt-[10px]'>Our English language instructors participate in the Be Student educational program of Central Asian University, ensuring a high academic standard and a modern approach to learning</p>
            </div>
            <div className="w-full lg:w-auto mt-6 lg:mt-0">
              <img className='w-full lg:w-[520px] hover:w-[540px] ' src="https://cambridgeonline.uz/_ipx/_/images/be-student-light.png" alt="" />
            </div>
          </div>

        </div>

























        <div className="w-full py-[80px] text-[#fff]">
          <div className="max-w-[1180px] mx-auto px-4">


            <div className="text-center">
              <h2 className="text-[32px] md:text-[40px] lg:text-[48px] font-bold mb-2">
                Our teachers
              </h2>
              <p className="text-[16px] md:text-[18px] lg:text-[20px] text-[#999999] mb-10">
                Our teachers are real heroes, you can get acquainted with them below
              </p>
            </div>


            <div className="flex flex-col lg:flex-row gap-10">


              <div className="flex flex-col gap-5 items-center lg:items-start">

                <div className="bg-[#f8f9fa1a] w-full max-w-[280px] rounded-[20px] py-2 px-3 h-[76px] flex items-center">
                  <img className="w-[55px] h-[55px]" src="https://app.cambridgeonline.uz/storage/site/13500b16-07b3-46c5-b2c2-4c2927e985a7_thumb.png" alt="" />
                  <div className="ml-3">
                    <span className="text-[18px] md:text-[20px] font-bold">
                      Sardor Erkinov
                    </span>
                    <br />
                    <span className="opacity-50 text-[14px] md:text-[16px]">
                      IELTS 8.5
                    </span>
                  </div>
                </div>



                <div className=" w-full max-w-[280px] rounded-[20px] py-2 px-3 h-[76px] flex items-center">
                  <img className="w-[55px] h-[55px]" src="https://app.cambridgeonline.uz/storage/site/e52fa4ab-25a6-457e-85ee-f06330e647e3_thumb.png" alt="" />
                  <div className="ml-3">
                    <span className="text-[18px] md:text-[20px] font-bold">
                      Jakhongir Abbasov
                    </span>
                    <br />
                    <span className="opacity-50 text-[14px] md:text-[16px]">
                      IELTS 8.0
                    </span>
                  </div>
                </div>




                <div className="bg-[#] w-full max-w-[280px] rounded-[20px] py-2 px-3 h-[76px] flex items-center">
                  <img className="w-[55px] h-[55px]" src="https://app.cambridgeonline.uz/storage/site/ff755a4e-26c0-4ccb-b383-8b138528af7e_thumb.png" alt="" />
                  <div className="ml-3">
                    <span className="text-[18px] md:text-[20px] font-bold">
                      Alijon Rakhmatov
                    </span>
                    <br />
                    <span className="opacity-50 text-[14px] md:text-[16px]">
                      IELTS 8.0
                    </span>
                  </div>
                </div>

              </div>


              <div className="flex justify-center">
                <video
                  className="w-full max-w-[328px] h-auto rounded-[30px]"
                  src="https://app.cambridgeonline.uz/storage/site/f297e4c5-256e-46cb-838e-84932efc98b8_poster.png"
                  controls
                />
              </div>


              <div className="w-full lg:max-w-[492px]">

                <p className="text-[14px] md:text-[16px] lg:text-[18px] leading-relaxed">
                  Mr. Sardor - I have won the “IELTS INSTRUCTOR OF 2023” award.
                  My main goal is to produce as many high scores (7.0+) as possible.
                  If you want to improve your writing and reading, you won't go wrong with me.
                </p>


                <div className="mt-10 flex flex-col sm:flex-row gap-5">

                  <div className="flex-1 bg-[#f8f9fa1a] rounded-[20px] p-5 hover:bg-[#0d99ff] transition">
                    <div className="bg-[#0d99ff] rounded-full ml-auto w-[15px] h-[15px]"></div>
                    <h1 className="text-[32px] md:text-[40px] font-bold mt-2">6+</h1>
                    <p className="opacity-50 text-[14px] md:text-[16px]">
                      years of experience
                    </p>
                  </div>

                  <div className="flex-1 bg-[#f8f9fa1a] rounded-[20px] p-5 hover:bg-[#e60c20] transition">
                    <div className="bg-[#e60c20] rounded-full ml-auto w-[15px] h-[15px]"></div>
                    <h1 className="text-[32px] md:text-[40px] font-bold mt-2">2000+</h1>
                    <p className="opacity-50 text-[14px] md:text-[16px]">
                      students studied
                    </p>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </div>

























        <div className="odilbek-2 ">
          <Swiper
            spaceBetween={50}
            slidesPerView={3}
            onSlideChange={() => console.log('slide change')}
            onSwiper={(swiper) => console.log(swiper)}>
            <SwiperSlide >
              <div className="w-[820px] h-[638px] bg-[#292D39] flex rounded-[20px]">

                <img className="w-[362px] h-[518px] pt-[40px] ml-[20px]" src="https://cambridgeonline.uz/_ipx/f_webp/images/students/IELTS-6-min.png" alt="" />


                <div className="ong ">

                  <h2 className='text-[36px] mt-[30px] ml-[20px]'>Yunusova Safiya</h2>
                  <p className='mt-[0px] mb-[40px] p-[20px]'>The IELTS course at Cambridge learning center is <br /> amazing! I got my desired score thanks to both my <br /> incredible teacher and the excellent learning <br /> center. Their support, resources, and guidance <br /> made all the difference in my preparation and <br /> success.</p>
                  <div className="ml-[20px] mt-[170px] bg-green-600 w-[178px] h-[156px] rounded-[15px] p-[20px]">
                    <div className="w-[15px] h-[15px] absolute hover:bg-white bg-[#B0D989] rounded-full ml-[120px]"></div>
                    <h1 className='text-[43px] font-bold '>8.0</h1>
                    <p className='text-[#91CF87]'> Overall IELTS Score </p>
                  </div>
                  <div className="ml-[210px] mt-[-156px] bg-green-600 w-[178px] h-[156px] rounded-[15px] p-[20px]">
                    <div className="w-[15px] h-[15px] absolute hover:bg-white bg-[#B0D989] rounded-full ml-[120px]"></div>
                    <h1 className='text-[43px] font-bold '>C1</h1>
                    <p className='text-[#91CF87]'>CEFR Level</p>
                  </div>
                </div>
              </div>


            </SwiperSlide>

            <SwiperSlide className='ml-[-200px]'></SwiperSlide>
            <SwiperSlide >
              <div className="w-[820px] h-[638px] bg-[#292D39] flex rounded-[20px]">

                <img className="w-[362px] h-[518px] pt-[40px] ml-[20px]" src="https://cambridgeonline.uz/_ipx/f_webp/images/students/IELTS-3-min.png" alt="" />


                <div className="ong ">

                  <h2 className='text-[36px] mt-[30px] ml-[20px]'>Odilov Elyor</h2>
                  <p className='mt-[-10px] mb-[20px]  p-[20px]'>The Cambridge Learning Center left a great <br /> impression on me. Through studying here for three <br /> months, I achieved a score of 8.0 on the IELTS <br /> exam. The greatest contribution to this success <br /> belongs to Mr. Sardor. His lessons are very <br /> effective and interesting, and he knows how to <br /> teach by taking into account the needs of each <br /> student. With his help, I’ve not only learned English <br /> but also understood it well and learned how to use <br /> it correctly. I express my deep gratitude to the <br /> Cambridge Learning Center and Mr. Sardor. If you <br /> also want to learn English or are preparing for the <br /> IELTS exam, I highly recommend this center.</p>
                  <div className="ml-[20px] mt-[30px] bg-blue-500 w-[178px] h-[156px] rounded-[15px] p-[20px]">
                    <div className="w-[15px] h-[15px] absolute hover:bg-white bg-blue-300 rounded-full ml-[120px]"></div>
                    <h1 className='text-[43px] font-bold '>8.0</h1>
                    <p className='text-[#91CF87]'> Overall IELTS Score </p>
                  </div>
                  <div className="ml-[210px] mt-[-156px] bg-blue-500 w-[178px] h-[156px] rounded-[15px] p-[20px]">
                    <div className="w-[15px] h-[15px] absolute hover:bg-white bg-blue-300 rounded-full ml-[120px]"></div>
                    <h1 className='text-[43px] font-bold '>C1</h1>
                    <p className='text-[#91CF87]'>CEFR Level</p>
                  </div>
                </div>
              </div>


            </SwiperSlide>
            <SwiperSlide className='ml-[-200px]'></SwiperSlide>

            <SwiperSlide >
              <div className="w-[820px] h-[638px] bg-[#292D39] flex rounded-[20px]">

                <img className="w-[362px] h-[518px] pt-[40px] ml-[20px]" src="https://cambridgeonline.uz/_ipx/f_webp/images/students/IELTS-2-min.png" alt="" />


                <div className="ong ">

                  <h2 className='text-[36px] mt-[30px] ml-[20px]'>Oltiboev Asilbek</h2>
                  <p className='mt-[10px] mb-[40px] p-[20px]'>Assalomu aleykum! After studying at the <br /> Cambridge Learning Center for 3 months, I <br /> achieved a score of 8.5. The person who <br /> contributed the most to this result was my teacher, <br /> Ms. Sandra. Her individual approach, not only her <br /> strictness but also her demonstration of hard work <br /> by example, helped me achieve this result. <br /> Additionally, the environment at the center played <br /> an important role, further increasing my desire and <br /> enthusiasm for studying. I am grateful to the <br /> center.</p>
                  <div className="ml-[20px] mt-[50px] bg-[#2B2B2B] w-[178px] h-[156px] rounded-[15px] p-[20px]">
                    <div className="w-[15px] h-[15px] absolute hover:bg-white bg-[#3b3b3b] rounded-full ml-[120px]"></div>
                    <h1 className='text-[43px] font-bold '>8.5</h1>
                    <p className='text-[#5b5b5b]'> Overall IELTS Score </p>
                  </div>
                  <div className="ml-[210px] mt-[-156px] bg-[#2B2B2B] w-[178px] h-[156px] rounded-[15px] p-[20px]">
                    <div className="w-[15px] h-[15px] absolute hover:bg-white bg-[#3b3b3b] rounded-full ml-[120px]"></div>
                    <h1 className='text-[43px] font-bold '>C2</h1>
                    <p className='text-[#5b5b5b]'>CEFR Level</p>
                  </div>
                </div>
              </div>


            </SwiperSlide>
            <SwiperSlide className='ml-[-200px]'></SwiperSlide>
            <SwiperSlide >
              <div className="w-[820px] h-[638px] bg-[#292D39] flex rounded-[20px]">

                <img className="w-[362px] h-[518px] pt-[40px] ml-[20px]" src="https://cambridgeonline.uz/_ipx/f_webp/images/students/IELTS-5-min.png" alt="" />


                <div className="ong ">

                  <h2 className='text-[36px] mt-[30px] ml-[20px]'>Boltayeva Lola</h2>
                  <p className='mt-[10px]  p-[20px]'>Assalomu aleykum, I studied the IELTS Level 2 course at Cambridge Learning Center for 3 months and achieved a score of 8.0. I would like to express my gratitude to my teachers Miss Indira and Mr. Sardor for their teaching and efforts to help us study well. I also thank Cambridge for creating such excellent learning conditions. Impossible is possible with Cambridge. Cambridge is the best </p>
                  <div className="ml-[20px] mt-[150px] bg-[#F8A700] w-[178px] h-[156px] rounded-[15px] p-[20px]">
                    <div className="w-[15px] h-[15px] absolute hover:bg-white bg-[#F8f700] rounded-full ml-[120px]"></div>
                    <h1 className='text-[43px] font-bold '>8.0</h1>
                    <p className='text-[#808080]'> Overall IELTS Score </p>
                  </div>
                  <div className="ml-[210px] mt-[-156px] bg-[#F8A700]  w-[178px] h-[156px] rounded-[15px] p-[20px]">
                    <div className="w-[15px] h-[15px] absolute hover:bg-white bg-[#F8f700] rounded-full ml-[120px]"></div>
                    <h1 className='text-[43px] font-bold '>C1</h1>
                    <p className='text-[#808080]'>CEFR Level</p>
                  </div>
                </div>
              </div>


            </SwiperSlide>
            <SwiperSlide className='ml-[-200px]'></SwiperSlide>
            <SwiperSlide >
              <div className="w-[820px] h-[638px] bg-[#292D39] flex rounded-[20px]">

                <img className="w-[362px] h-[518px] pt-[40px] ml-[20px]" src="https://cambridgeonline.uz/_ipx/f_webp/images/students/IELTS-1-min.png" alt="" />


                <div className="ong ">

                  <h2 className='text-[36px] mt-[30px] ml-[20px]'>Yuldoshev Firdavs</h2>

                  <p className='mt-[10px] mb-[-140px] p-[20px]'>Well, personally, I think it is one of the best <br /> educational centers in Uzbekistan if not the only <br /> one. Most of the teachers are dedicated to their <br /> jobs and know how to keep students occupied <br /> throughout the lessons with different interactive <br /> activities. Besides, its environment is specifically <br /> designed to make the learning process more <br /> pleasant (not boring unlike others). In a nutshell, it <br /> is off the hook and I had one of the coolest and <br /> memorable experiences there. If someone asked <br /> me for a place to learn English, it would come to <br /> my mind first.</p>
                  <div className="ml-[20px] mt-[170px] bg-[#E70F20] w-[178px] h-[156px] rounded-[15px] p-[20px]">
                    <div className="w-[15px] h-[15px] absolute hover:bg-white bg-[#970b20] rounded-full ml-[120px]"></div>
                    <h1 className='text-[43px] font-bold '>8.0</h1>
                    <p className='text-[#808080]'> Overall IELTS Score </p>
                  </div>
                  <div className="ml-[210px] mt-[-156px] bg-[#E70F20]  w-[178px] h-[156px] rounded-[15px] p-[20px]">
                    <div className="w-[15px] h-[15px] absolute hover:bg-white bg-[#970b20] rounded-full ml-[120px]"></div>
                    <h1 className='text-[43px] font-bold '>C1</h1>
                    <p className='text-[#808080]'>CEFR Level</p>
                  </div>
                </div>
              </div>


            </SwiperSlide>
            <SwiperSlide className='ml-[-200px]'></SwiperSlide>
            <SwiperSlide className='mr-[200px]' >
              <div className="w-[820px] h-[638px] bg-[#292D39] flex rounded-[20px]">

                <img className="w-[362px] h-[518px] pt-[40px] ml-[20px]" src="https://cambridgeonline.uz/_ipx/f_webp/images/students/IELTS-6-min.png" alt="" />


                <div className="ong ">

                  <h2 className='text-[36px] mt-[30px] ml-[20px]'>Yunusova Safiya</h2>
                  <p className='mt-[10px] mb-[40px] p-[20px]'>The IELTS course at Cambridge learning center is <br /> amazing! I got my desired score thanks to both my <br /> incredible teacher and the excellent learning <br /> center. Their support, resources, and guidance <br /> made all the difference in my preparation and <br /> success.</p>
                  <div className="ml-[20px] mt-[150px] bg-green-600 w-[178px] h-[156px] rounded-[15px] p-[20px]">
                    <div className="w-[15px] h-[15px] absolute hover:bg-white bg-[#B0D989] rounded-full ml-[120px]"></div>
                    <h1 className='text-[43px] font-bold '>8.0</h1>
                    <p className='text-[#91CF87]'> Overall IELTS Score </p>
                  </div>
                  <div className="ml-[210px] mt-[-156px] bg-green-600 w-[178px] h-[156px] rounded-[15px] p-[20px]">
                    <div className="w-[15px] h-[15px] absolute hover:bg-white bg-[#B0D989] rounded-full ml-[120px]"></div>
                    <h1 className='text-[43px] font-bold '>C1</h1>
                    <p className='text-[#91CF87]'>CEFR Level</p>
                  </div>
                </div>
              </div>


            </SwiperSlide>

          </Swiper>



        </div>




















        <div>
          <div className="w-full px-[15px] py-[40px]  min-h-screen">
            <div className="flex flex-col items-center mb-[40px]">
              <h1 className='text-[36px] md:text-[48px] font-bold text-white'>FAQ</h1>
              <p className='text-[18px] md:text-[20px] text-[#737373] text-center max-w-[600px]'>
                Get answers to frequently asked questions.
              </p>
            </div>
            <div className="max-w-[1140px] w-full mx-auto bg-[#1a1c26] rounded-[20px] p-[20px] md:p-[40px]">
              <div className='py-[25px] border-b border-[#323232]'>
                <div className="flex justify-between items-center gap-[20px]">
                  <h1 className='text-[18px] md:text-[22px] text-white leading-[1.4] font-medium'>
                    What does a hybrid education system mean?
                  </h1>
                  <div className='min-w-[40px] h-[40px] bg-[#0095FF] rounded-full flex items-center justify-center text-white text-[24px] cursor-pointer hover:bg-blue-600'>
                    +
                  </div>
                </div>
              </div>

              <div className='py-[25px] border-b border-[#323232]'>
                <div className="flex justify-between items-center gap-[20px]">
                  <h1 className='text-[18px] md:text-[22px] text-white leading-[1.4] font-medium'>
                    At what age do you accept students for your English courses?
                  </h1>
                  <div className='min-w-[40px] h-[40px] bg-[#0095FF] rounded-full flex items-center justify-center text-white text-[24px] cursor-pointer hover:bg-blue-600 '>
                    +
                  </div>
                </div>
              </div>

              <div className='py-[25px] border-b border-[#323232]'>
                <div className="flex justify-between items-center gap-[20px]">
                  <h1 className='text-[18px] md:text-[22px] text-white leading-[1.4] font-medium'>
                    Do you provide students with the necessary books, or do we need to purchase them ourselves?
                  </h1>
                  <div className='min-w-[40px] h-[40px] bg-[#0095FF] rounded-full flex items-center justify-center text-white text-[24px] cursor-pointer hover:bg-blue-600 '>
                    +
                  </div>
                </div>
              </div>

              <div className='py-[25px] border-b border-[#323232]'>
                <div className="flex justify-between items-center gap-[20px]">
                  <h1 className='text-[18px] md:text-[22px] text-white leading-[1.4] font-medium'>
                    What methods and systems of teaching English do you use?
                  </h1>
                  <div className='min-w-[40px] h-[40px] bg-[#0095FF] rounded-full flex items-center justify-center text-white text-[24px] cursor-pointer hover:bg-blue-600 '>
                    +
                  </div>
                </div>
              </div>

              <div className='py-[25px] border-b border-[#323232]'>
                <div className="flex justify-between items-center gap-[20px]">
                  <h1 className='text-[18px] md:text-[22px] text-white leading-[1.4] font-medium'>
                    How to use your free services?
                  </h1>
                  <div className='min-w-[40px] h-[40px] bg-[#0095FF] rounded-full flex items-center justify-center text-white text-[24px] cursor-pointer hover:bg-blue-600 '>
                    +
                  </div>
                </div>
              </div>

              <div className='py-[25px] border-b border-[#323232]'>
                <div className="flex justify-between items-center gap-[20px]">
                  <h1 className='text-[18px] md:text-[22px] text-white leading-[1.4] font-medium'>
                    How to determine your own level of knowledge of English before choosing a course?
                  </h1>
                  <div className='min-w-[40px] h-[40px] bg-[#0095FF] rounded-full flex items-center justify-center text-white text-[24px] cursor-pointer hover:bg-blue-600 '>
                    +
                  </div>
                </div>
              </div>

              <div className='py-[25px] border-b border-[#323232]'>
                <div className="flex justify-between items-center gap-[20px]">
                  <h1 className='text-[18px] md:text-[22px] text-white leading-[1.4] font-medium'>
                    How long does it take to learn English from scratch?
                  </h1>
                  <div className='min-w-[40px] h-[40px] bg-[#0095FF] rounded-full flex items-center justify-center text-white text-[24px] cursor-pointer hover:bg-blue-600 '>
                    +
                  </div>
                </div>
              </div>


              <div className='py-[25px]'>
                <div className="flex justify-between items-center gap-[20px]">
                  <h1 className='text-[18px] md:text-[22px] text-white leading-[1.4] font-medium'>
                    What is Cashback and how to get it?
                  </h1>
                  <div className='min-w-[40px] h-[40px] bg-[#0095FF] rounded-full flex items-center justify-center text-white text-[24px] cursor-pointer hover:bg-blue-600 duration-200'>
                    +
                  </div>
                </div>
              </div>

            </div>
          </div>
          <div className='w-full bg-[#1a1c26] mt-[40px] py-[40px] px-[20px] md:px-[60px] lg:px-[120px]'>
            <div className='max-w-[1440px] mx-auto'>
              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[40px] lg:gap-[60px]'>
                <div className='flex flex-col items-start'>
                  <img className='w-[180px] lg:w-[220px] mb-[20px]' src="./public/bir.svg" alt="Cambridge Logo" />
                </div>
                <div className='flex flex-col gap-[20px]'>
                  <h2 className='text-white text-[22px] lg:text-[25px] font-bold'>Cambridge Learning Center</h2>
                  <div className='flex gap-[30px] lg:gap-[50px]'>
                    <div className='flex flex-col gap-[12px]'>
                      <a href="#" className='text-[#737373] text-[18px] hover:text-white '>Courses <i className="bi bi-arrow-up-right"></i></a>
                      <a href="#" className='text-[#737373] text-[18px] hover:text-white '>Career <i className="bi bi-arrow-up-right"></i></a>
                      <a href="#" className='text-[#737373] text-[18px] hover:text-white '>Check Certificate <i className="bi bi-arrow-up-right"></i></a>
                    </div>
                    <div className='flex flex-col gap-[12px]'>
                      <a href="#" className='text-[#737373] text-[18px] hover:text-white '>Branches <i className="bi bi-arrow-up-right"></i></a>
                      <a href="#" className='text-[#737373] text-[18px] hover:text-white '>IELTS Mock <i className="bi bi-arrow-up-right"></i></a>
                    </div>
                  </div>
                </div>
                <div className='flex flex-col gap-[20px]'>
                  <h2 className='text-white text-[22px] lg:text-[25px] font-bold'>Our contacts</h2>
                  <p className='text-[#737373] text-[18px] flex items-center gap-[10px]'>
                    <i className="bi bi-telephone text-[#0d99ff]"></i> +998 78 777 77 74
                  </p>
                </div>
                <div className='flex flex-col gap-[20px]'>
                  <h2 className='text-white text-[22px] lg:text-[25px] font-bold'>Our social media</h2>
                  <div className='flex gap-[20px] text-[#737373] text-[28px] lg:text-[32px] mb-[10px]'>
                    <i className="bi bi-youtube hover:text-red-600 cursor-pointer duration-200"></i>
                    <i className="bi bi-instagram hover:text-pink-500 cursor-pointer duration-200"></i>
                    <i className="bi bi-telegram hover:text-blue-400 cursor-pointer duration-200"></i>
                  </div>
                  <button className='w-full md:w-[230px] h-[60px] bg-[#0d99ff] rounded-[15px] text-white text-[16px] font-bold uppercase hover:bg-blue-600 duration-200 shadow-lg'>
                    Online Payment
                  </button>
                </div>
              </div>
              <div className='border-t border-[#323232] mt-[60px] pt-[30px] flex justify-between items-center '>
                <p className='text-[#737373] text-[14px] md:text-[16px] text-center '>
                  Copyright © 2024 Cambridge LLC. All Rights Reserved
                </p>
                <a href="#" className='text-[#737373] text-[16px] hover:text-white '>
                  Public offer <i className="bi bi-arrow-up-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>

    </>
  )
}

export default App
