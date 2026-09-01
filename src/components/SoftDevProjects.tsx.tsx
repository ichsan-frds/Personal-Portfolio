import { FaGithub } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { MdOutlineOpenInBrowser } from "react-icons/md";
import { HiOutlinePresentationChartLine } from "react-icons/hi";
import { TbPropeller } from "react-icons/tb";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog"
import { CTAButton } from "./custom-ui/CTAButton";

export default function SoftdevProjects(){
    return (
        <>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 lg:grid-cols-3 gap-12 sm:gap-0 lg:gap-8 pt-4 pb-12'>
               <img src="https://raw.githubusercontent.com/ichsan-frds/Image-Repo/refs/heads/main/LittleStARCoverPhoto.jpeg" alt="Little StAR" 
                    className='bg-slate-200 col-span-1 md:col-span-2 lg:col-span-1 rounded-md object-cover sm:aspect-square sm:w-[256px] sm:h-[256px]'/>
                <div className='flex-col md:col-span-3 lg:col-span-2 space-y-4'>
                    <div className='flex gap-x-6 sm:text-sm md:text-base text-slate-600'>
                        <time dateTime="2025-06-24" className='flex gap-x-2 text-sm text-slate-400'>July 10, 2026</time>
                        <span className='flex gap-x-2 text-xs self-center'>Swift</span>
                        <span className='flex gap-x-2 text-xs self-center'>ARKit</span>
                        <span className='flex gap-x-2 text-xs self-center'>RealityKit</span>
                        <span className='flex gap-x-2 text-xs self-center'>AVFoundation</span>
                    </div>
                    <h1 className='font-medium text-lg leading-7 tracking-wide'>Little StAR</h1>
                    <h2 className='font-medium text-sm'>iOS Developer & AR Developer</h2>
                    <h2 className='text-sm text-slate-600 tracking-wide'>Little StAR brings children’s stories to life through an interactive iOS AR experience, combining magical engagement with many interaction variety to keep kids focused without overstimulating them.</h2>
                    <div className="flex gap-8">
                        <CTAButton 
                            href="https://testflight.apple.com/join/A6a5Sj7E" 
                            title="Testflight" 
                            logo={TbPropeller}
                        />
                    </div>
                </div>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 lg:grid-cols-3 gap-12 sm:gap-0 lg:gap-8 pt-4 pb-12'>
               <img src="https://raw.githubusercontent.com/ell28/CH3_FromPiecesToProduct/refs/heads/main/ZonyImage.png" alt="Zony" 
                    className='bg-slate-200 col-span-1 md:col-span-2 lg:col-span-1 rounded-md object-cover sm:aspect-square sm:w-[256px] sm:h-[256px]'/>
                <div className='flex-col md:col-span-3 lg:col-span-2 space-y-4'>
                    <div className='flex gap-x-6 sm:text-sm md:text-base text-slate-600'>
                        <time dateTime="2025-06-24" className='flex gap-x-2 text-sm text-slate-400'>June 11, 2026</time>
                        <span className='flex gap-x-2 text-xs self-center'>Swift</span>
                        <span className='flex gap-x-2 text-xs self-center'>SwiftUI</span>
                        <span className='flex gap-x-2 text-xs self-center'>HealthKit</span>
                    </div>
                    <h1 className='font-medium text-lg leading-7 tracking-wide'>Zony</h1>
                    <h2 className='font-medium text-sm'>iOS Developer</h2>
                    <h2 className='text-sm text-slate-600 tracking-wide'>Zony is an iOS workout monitoring application for children with asthma. Zony also available on the watchOS as a companion app.</h2>
                    <div className="flex gap-8">
                        <CTAButton 
                            href="https://testflight.apple.com/join/54rtzuy9" 
                            title="Testflight" 
                            logo={TbPropeller}
                        />
                        <CTAButton 
                            href="https://github.com/ell28/CH3_FromPiecesToProduct" 
                            title="GitHub" 
                            logo={FaGithub}
                        />
                    </div>
                </div>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 lg:grid-cols-3 gap-12 sm:gap-0 lg:gap-8 pt-4 pb-12'>
               <img src="https://raw.githubusercontent.com/ichsan-frds/MBTI-Contacts/refs/heads/main/MBTIContactsImage.png" alt="AURA" 
                    className='bg-slate-200 col-span-1 md:col-span-2 lg:col-span-1 rounded-md object-cover sm:aspect-square sm:w-[256px] sm:h-[256px]'/>
                <div className='flex-col md:col-span-3 lg:col-span-2 space-y-4'>
                    <div className='flex gap-x-6 sm:text-sm md:text-base text-slate-600'>
                        <time dateTime="2025-06-24" className='flex gap-x-2 text-sm text-slate-400'>Apr 28, 2026</time>
                        <span className='flex gap-x-2 text-xs self-center'>Swift</span>
                        <span className='flex gap-x-2 text-xs self-center'>SwiftUI</span>
                        <span className='flex gap-x-2 text-xs self-center'>SwiftData</span>
                    </div>
                    <h1 className='font-medium text-lg leading-7 tracking-wide'>AURA</h1>
                    <h2 className='font-medium text-sm'>iOS Developer</h2>
                    <h2 className='text-sm text-slate-600 tracking-wide'>This project demonstrates a 'remix' on the native iOS Contacts app, featuring MBTI-based contact grouping alongside mutual personality analysis, all built within a 2-week development time.</h2>
                    <div className="flex gap-8">
                        <CTAButton 
                            href="https://github.com/ichsan-frds/MBTI-Contacts" 
                            title="GitHub" 
                            logo={FaGithub}
                        />
                    </div>
                </div>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 lg:grid-cols-3 gap-12 sm:gap-0 lg:gap-8 pt-4 pb-12'>
               <img src="https://raw.githubusercontent.com/ichsan-frds/Habit-Tracker/refs/heads/main/HabitTrackerImage.png" alt="Habit Tracker" 
                    className='bg-slate-200 col-span-1 md:col-span-2 lg:col-span-1 rounded-md object-cover sm:aspect-square sm:w-[256px] sm:h-[256px]'/>
                <div className='flex-col md:col-span-3 lg:col-span-2 space-y-4'>
                    <div className='flex gap-x-6 sm:text-sm md:text-base text-slate-600'>
                        <time dateTime="2025-06-24" className='flex gap-x-2 text-sm text-slate-400'>Mar 13, 2026</time>
                        <span className='flex gap-x-2 text-xs self-center'>Swift</span>
                        <span className='flex gap-x-2 text-xs self-center'>SwiftUI</span>
                        <span className='flex gap-x-2 text-xs self-center'>SwiftData</span>
                    </div>
                    <h1 className='font-medium text-lg leading-7 tracking-wide'>Habit Tracker</h1>
                    <h2 className='font-medium text-sm'>iOS Developer</h2>
                    <h2 className='text-sm text-slate-600 tracking-wide'>This project serves as the first step into Apple ecosystem development, built to learn Apple frameworks by delivering a functional Habit Tracker app within a 1-week timeframe.</h2>
                    <div className="flex gap-8">
                        <CTAButton 
                            href="https://github.com/ichsan-frds/Habit-Tracker" 
                            title="GitHub" 
                            logo={FaGithub}
                        />
                    </div>
                </div>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 lg:grid-cols-3 gap-12 sm:gap-0 lg:gap-8 pt-4 pb-12'>
                <img src="https://raw.githubusercontent.com/ichsan-frds/Adaptive-Task-Scheduler/refs/heads/main/AdaptiveTaskSchedulerImage.png" alt="Adaptive Task Scheduler" 
                    className='bg-slate-200 col-span-1 md:col-span-2 lg:col-span-1 rounded-md object-cover sm:aspect-square sm:w-[256px] sm:h-[256px]'/>
                <div className='flex-col md:col-span-3 lg:col-span-2 space-y-4'>
                    <div className='flex gap-x-6 sm:text-sm md:text-base text-slate-600'>
                        <time dateTime="2025-06-24" className='flex gap-x-2 text-sm text-slate-400'>Dec 16, 2025</time>
                        <span className='flex gap-x-2 text-xs self-center'>Python</span>
                        <span className='flex gap-x-2 text-xs self-center'>OpenMPI</span>
                        <span className='flex gap-x-2 text-xs self-center'>Docker</span>
                    </div>
                    <h1 className='font-medium text-lg leading-7 tracking-wide'>Adaptive Task Scheduler</h1>
                    <h2 className='font-medium text-sm'>Full-Stack Developer</h2>
                    <h2 className='text-sm text-slate-600 tracking-wide'>This project demonstrates a distributed computing simulation using MPI (Message Passing Interface) with dynamic load balancing, executed on an HPC environment, and controlled via an interactive Streamlit dashboard running on a local machine.</h2>
                    <div className="flex gap-8">
                        <CTAButton 
                            href="https://github.com/ichsan-frds/Adaptive-Task-Scheduler" 
                            title="GitHub" 
                            logo={FaGithub}
                        />
                        <Dialog>
                            <DialogTrigger asChild>
                                <button
                                    type="button"
                                    className="group inline-block w-8 h-8 sm:w-10 sm:h-10 shrink-0 focus:outline-none"
                                >
                                    <HiOutlinePresentationChartLine 
                                        title="Presentation" 
                                        className="w-full h-full transform-gpu origin-center transition-transform duration-300 group-hover:scale-110 cursor-pointer" 
                                    />
                                </button>
                            </DialogTrigger>
                            <DialogContent className="max-w-4xl h-[90vh] p-6">
                                <DialogHeader>
                                    <DialogTitle className="text-2xl">Final Presentation</DialogTitle>
                                        </DialogHeader>
                                            <div className=" w-full h-[70vh]">
                                                <iframe
                                                    src="https://drive.google.com/file/d/1ChTMPlYeZsXE7Z8wh2nnAaixTCBfkVct/preview"
                                                    className="w-full h-full border rounded-md"
                                                    title="FP PDF"
                                                />
                                            </div>
                            </DialogContent>
                        </Dialog>
                    </div>
                </div>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 lg:grid-cols-3 gap-12 sm:gap-0 lg:gap-8 pt-4 pb-12'>
                <img src="https://raw.githubusercontent.com/ichsan-frds/Image-Repo/refs/heads/main/HimatifAppsImage" alt="Himatif Apps" 
                    className='bg-slate-200 col-span-1 md:col-span-2 lg:col-span-1 rounded-md object-cover sm:aspect-square sm:w-[256px] sm:h-[256px]'/>
                <div className='flex-col md:col-span-3 lg:col-span-2 space-y-4'>
                    <div className='flex gap-x-6 sm:text-sm md:text-base text-slate-600'>
                        <p className='flex gap-x-2 text-sm text-slate-400'>Dec 7, 2025</p>
                        <span className='flex gap-x-2 text-xs self-center'>Next.js</span>
                        <span className='flex gap-x-2 text-xs self-center'>React</span>
                    </div>
                    <h1 className='font-medium text-lg leading-7 tracking-wide'>Himatif Apps</h1>
                    <h2 className='font-medium text-sm'>Front-End Developer</h2>
                    <h2 className='text-sm text-slate-600 tracking-wide'>Himatif Apps is a super app made for Universitas Padjajaran Informatics Engineering Student intended to use for students and alumni internship or work database, learning materials bank, and many more.</h2>
                    <div className="flex gap-8">
                        <CTAButton 
                            href="https://apps.himatif.org" 
                            title="Website" 
                            logo={MdOutlineOpenInBrowser}
                        />
                    </div>
                </div>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 lg:grid-cols-3 gap-12 sm:gap-0 lg:gap-8 pt-4 pb-12'>
                <img src="https://raw.githubusercontent.com/ichsan-frds/Image-Repo/refs/heads/main/Sobat-Warung-1.png" alt="Sobat Warung" 
                    className='bg-slate-200 col-span-1 md:col-span-2 lg:col-span-1 rounded-md object-cover sm:aspect-square sm:w-[256px] sm:h-[256px]'/>
                <div className='flex-col md:col-span-3 lg:col-span-2 space-y-4'>
                    <div className='flex gap-x-6 sm:text-sm md:text-base text-slate-600'>
                        <time dateTime="2025-06-24" className='flex gap-x-2 text-sm text-slate-400'>Aug 24, 2025</time>
                        <span className='flex gap-x-2 text-xs self-center'>FastAPI</span>
                        <span className='flex gap-x-2 text-xs self-center'>MongoDB</span>
                        <span className='flex gap-x-2 text-xs self-center'>GCP</span>
                    </div>
                    <h1 className='font-medium text-lg leading-7 tracking-wide'>Sobat Warung</h1>
                    <h2 className='font-medium text-sm'>Team Lead, Back-End Developer, and MLOps Engineer</h2>
                    <h2 className='text-sm text-slate-600 tracking-wide'>Sobat Warung is a WhatsApp Bot–based solution that empowers urban micro-shops (warung) through data-driven insights. By collecting transactional data across locations, it enables features like demand forecasting, smart stock bundling, and collaborative purchasing with nearby warung.</h2>
                    <div className="flex gap-8">
                        <CTAButton 
                            href="http://wa.me/+14155238886?text=join%20do-tea" 
                            title="WhatsApp" 
                            logo={FaWhatsapp}
                        />
                        <CTAButton 
                            href="https://github.com/nrkahfirhmd/aic-14" 
                            title="GitHub" 
                            logo={FaGithub}
                        />
                    </div>
                </div>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 lg:grid-cols-3 gap-12 sm:gap-0 lg:gap-8 pt-4 pb-12'>
                <img src="https://raw.githubusercontent.com/ichsan-frds/Image-Repo/refs/heads/main/EdusiapImage2" alt="EduSiap" 
                    className='bg-slate-200 col-span-1 md:col-span-2 lg:col-span-1 rounded-md object-cover sm:aspect-square sm:w-[256px] sm:h-[256px]'/>
                <div className='flex-col md:col-span-3 lg:col-span-2 space-y-4'>
                    <div className='flex gap-x-6 sm:text-sm md:text-base text-slate-600'>
                        <time dateTime="2025-06-24" className='flex gap-x-2 text-sm text-slate-400'>June 24, 2025</time>
                        <span className='flex gap-x-2 text-xs self-center'>Express.js</span>
                        <span className='flex gap-x-2 text-xs self-center'>MySQL</span>
                    </div>
                    <h1 className='font-medium text-lg leading-7 tracking-wide'>EduSiap</h1>
                    <h2 className='font-medium text-sm'>Back-End Developer</h2>
                    <h2 className='text-sm text-slate-600 tracking-wide'>EduSiap is an educational video platform designed to support children's learning by providing engaging video content, interactive quizzes, and fun storybooks.</h2>
                    <div className="flex gap-8">
                        <CTAButton 
                            href="https://edusiap.online" 
                            title="Website" 
                            logo={MdOutlineOpenInBrowser}
                        />
                        <CTAButton 
                            href="https://github.com/muhammad22015/EduSiap-8" 
                            title="GitHub" 
                            logo={FaGithub}
                        />
                    </div>
                </div>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 lg:grid-cols-3 gap-12 sm:gap-0 lg:gap-8 pt-4 pb-12'>
                <img src="https://raw.githubusercontent.com/ichsan-frds/Image-Classification-Mediapipe/refs/heads/main/ImageClassificationMediapipeImage.png" alt="Image Classification" 
                    className='bg-slate-200 col-span-1 md:col-span-2 lg:col-span-1 rounded-md object-cover sm:aspect-square sm:w-[256px] sm:h-[256px]'/>
                <div className='flex-col md:col-span-3 lg:col-span-2 space-y-4'>
                    <div className='flex gap-x-6 sm:text-sm md:text-base text-slate-600'>
                        <time dateTime="2025-06-17" className='flex gap-x-2 text-sm text-slate-400'>June 17, 2025</time>
                        <span className='flex gap-x-2 text-xs self-center'>Python</span>
                        <span className='flex gap-x-2 text-xs self-center'>Mediapipe</span>
                    </div>
                    <h1 className='font-medium text-lg leading-7 tracking-wide'>Image Classification Mediapipe</h1>
                    <h2 className='font-medium text-sm'>Developer</h2>
                    <h2 className='text-sm text-slate-600 tracking-wide'>A fun final project of my university course in Digital Image Processing and Analysis that aims to explore image manipulation using Mediapipe, using either static images or live feed as the input.</h2>
                    <div className="flex gap-8">
                        <CTAButton 
                            href="https://github.com/ichsan-frds/Image-Classification-Mediapipe" 
                            title="GitHub" 
                            logo={FaGithub}
                        />
                    </div>
                </div>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 lg:grid-cols-3 gap-12 sm:gap-0 lg:gap-8 pt-4 pb-12'>
                <img src="https://raw.githubusercontent.com/ichsan-frds/Image-Repo/refs/heads/main/KamusAksaraSundaImage3.png" alt="Kamus" 
                    className='bg-slate-200 col-span-1 md:col-span-2 lg:col-span-1 rounded-md object-cover sm:aspect-square sm:w-[256px] sm:h-[256px]'/>
                <div className='flex-col md:col-span-3 lg:col-span-2 space-y-4'>
                    <div className='flex gap-x-6 sm:text-sm md:text-base text-slate-600'>
                        <time dateTime="2025-06-17" className='flex gap-x-2 text-sm text-slate-400'>June 17, 2025</time>
                        <span className='flex gap-x-2 text-xs self-center'>Python</span>
                        <span className='flex gap-x-2 text-xs self-center'>Streamlit</span>
                        <span className='flex gap-x-2 text-xs self-center'>GraphDB</span>
                    </div>
                    <h1 className='font-medium text-lg leading-7 tracking-wide'>Kamus Translasi Aksara Sunda</h1>
                    <h2 className='font-medium text-sm'>Developer</h2>
                    <h2 className='text-sm text-slate-600 tracking-wide'>It is a software that serves as a dictionary for translating Old Sundanese script vocabulary into the Indonesian language.</h2>
                    <div className="flex gap-8">
                        <CTAButton 
                            href="https://github.com/ichsan-frds/Kamus-Translasi-Aksara-Sunda" 
                            title="GitHub" 
                            logo={FaGithub}
                        />
                    </div>
                </div>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 lg:grid-cols-3 gap-12 sm:gap-0 lg:gap-8 pt-4 pb-12'>
                <img src="https://raw.githubusercontent.com/ichsan-frds/Library-Management-System/refs/heads/main/LibraryManagementSystemImage.jpg" alt="Library Management" 
                    className='bg-slate-200 col-span-1 md:col-span-2 lg:col-span-1 rounded-md object-cover sm:aspect-square sm:w-[256px] sm:h-[256px]'/>
                <div className='flex-col md:col-span-3 lg:col-span-2 space-y-4'>
                    <div className='flex gap-x-6 sm:text-sm md:text-base text-slate-600'>
                        <time dateTime="2023-12-10" className='flex gap-x-2 text-sm text-slate-400'>Dec 10, 2023</time>
                        <span className='flex gap-x-2 text-xs self-center'>Java</span>
                        <span className='flex gap-x-2 text-xs self-center'>Netbeans</span>
                    </div>
                    <h1 className='font-medium text-lg leading-7 tracking-wide'>Library Management System</h1>
                    <h2 className='font-medium text-sm'>Developer</h2>
                    <h2 className='text-sm text-slate-600 tracking-wide'>The application allows users to manage book inventory, member records, and borrowing activities through an interactive desktop interface.</h2>
                    <div className="flex gap-8">
                        <CTAButton 
                            href="https://github.com/ichsan-frds/Library-Management-System" 
                            title="GitHub" 
                            logo={FaGithub}
                        />
                    </div>
                </div>
            </div>
        </>
    );
}