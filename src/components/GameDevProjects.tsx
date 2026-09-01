import { FaGithub } from "react-icons/fa";
import { FaItchIo } from "react-icons/fa";
import { FaFigma } from "react-icons/fa";
import { TbPropeller } from "react-icons/tb";
import { CTAButton } from "./custom-ui/CTAButton";

export default function GameDevProjects(){
    return (
        <>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 lg:grid-cols-3 gap-12 sm:gap-0 lg:gap-8 pt-4 pb-12'>
                <img src="https://raw.githubusercontent.com/ichsan-frds/Image-Repo/refs/heads/main/TCGCoverPhoto.png" alt="Godot TCG" 
                    className='bg-slate-200 col-span-1 md:col-span-2 lg:col-span-1 rounded-md object-cover sm:aspect-square sm:w-[256px] sm:h-[256px]'/>
                <div className='flex-col md:col-span-3 lg:col-span-2 space-y-4'>
                    <div className='flex gap-x-6 sm:text-sm md:text-base text-slate-600'>
                        <time dateTime="2025-06-18" className='flex gap-x-2 text-sm text-slate-400'>August 27, 2026</time>
                        <span className='flex gap-x-2 text-xs self-center'>Figma</span>
                        <span className='flex gap-x-2 text-xs self-center'>Notion</span>
                        <span className='flex gap-x-2 text-xs self-center'>Godot</span>
                        <span className='flex gap-x-2 text-xs self-center'>GDScript</span>
                    </div>
                    <h1 className='font-medium text-lg leading-7 tracking-wide'>The Chronicles of Gilbert (TCG)</h1>
                    <h2 className='font-medium text-sm'>Game Designer, Producer, and Developer</h2>
                    <h2 className='text-sm text-slate-600 tracking-wide'>TCG is a real-time action card battler where you dive into dungeons to explore the unknown that invades the earth.</h2>
                    <div className="flex gap-8">
                        <CTAButton 
                            href="https://testflight.apple.com/join/yNDMBs97" 
                            title="Testflight" 
                            logo={TbPropeller}
                        />
                        <CTAButton 
                            href="https://www.figma.com/board/6dO5draZGoZcqpIetLwb4i/CH5---Gameplay-Flow?node-id=0-1&t=8ewkNJb6lAGNxgcV-0" 
                            title="Figma" 
                            logo={FaFigma}
                        />
                    </div>
                </div>
            </div>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 lg:grid-cols-3 gap-12 sm:gap-0 lg:gap-8 pt-4 pb-12'>
                <img src="https://raw.githubusercontent.com/ichsan-frds/Image-Repo/refs/heads/main/WarnetCoverPhoto.jpeg" alt="Gameseed Warnet" 
                    className='bg-slate-200 col-span-1 md:col-span-2 lg:col-span-1 rounded-md object-cover sm:aspect-square sm:w-[256px] sm:h-[256px]'/>
                <div className='flex-col md:col-span-3 lg:col-span-2 space-y-4'>
                    <div className='flex gap-x-6 sm:text-sm md:text-base text-slate-600'>
                        <time dateTime="2025-06-18" className='flex gap-x-2 text-sm text-slate-400'>July 04, 2026</time>
                        <span className='flex gap-x-2 text-xs self-center'>Figma</span>
                        <span className='flex gap-x-2 text-xs self-center'>Notion</span>
                        <span className='flex gap-x-2 text-xs self-center'>Unity</span>
                        <span className='flex gap-x-2 text-xs self-center'>C#</span>
                    </div>
                    <h1 className='font-medium text-lg leading-7 tracking-wide'>Warnet: War on the Bandwidth</h1>
                    <h2 className='font-medium text-sm'>Game Designer & Developer</h2>
                    <h2 className='text-sm text-slate-600 tracking-wide'>Warnet is a 2D comedy stealth simulation set in an Indonesian internet café (warnet) during the early 2000s. The player controls a teenager attempting to secretly download an enormous file before session time runs out, while avoiding detection by the Operator (OP Warnet).</h2>
                    <div className="flex gap-8">
                        <CTAButton 
                            href="https://tabgn.itch.io/237-warnet-tunggu-aku-buat-game-nanti-pc" 
                            title="Itch.io" 
                            logo={FaItchIo}
                        />
                        <CTAButton 
                            href="https://www.figma.com/board/zhOAd80LZjaVenRtq1woy6/Gameseed-2026---Coders-Artist?node-id=0-1&t=Qcf1dFVkXvvnzJHA-1" 
                            title="Figma" 
                            logo={FaFigma}
                        />
                    </div>
                </div>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 lg:grid-cols-3 gap-12 sm:gap-0 lg:gap-8 pt-4 pb-12'>
                <img src="https://raw.githubusercontent.com/ichsan-frds/LittleNest-VR/refs/heads/main/LittleNestImage.png" alt="Unity VR LittleNest" 
                    className='bg-slate-200 col-span-1 md:col-span-2 lg:col-span-1 rounded-md object-cover sm:aspect-square sm:w-[256px] sm:h-[256px]'/>
                <div className='flex-col md:col-span-3 lg:col-span-2 space-y-4'>
                    <div className='flex gap-x-6 sm:text-sm md:text-base text-slate-600'>
                        <time dateTime="2025-06-18" className='flex gap-x-2 text-sm text-slate-400'>June 18, 2025</time>
                        <span className='flex gap-x-2 text-xs self-center'>Unity</span>
                        <span className='flex gap-x-2 text-xs self-center'>C#</span>
                        <span className='flex gap-x-2 text-xs self-center'>Blender</span>
                    </div>
                    <h1 className='font-medium text-lg leading-7 tracking-wide'>LittleNest</h1>
                    <h2 className='font-medium text-sm'>Game Developer</h2>
                    <h2 className='text-sm text-slate-600 tracking-wide'>LittleNest is an interactive VR simulation game that allows players to experience the challenges and responsibilities of caring for a baby firsthand. Designed with a learning by doing approach, this game immerses players in the role of a caregiver, offering a hands-on learning experience beyond just reading or watching theory.</h2>
                    <div className="flex gap-8">
                        <CTAButton 
                            href="https://github.com/ichsan-frds/LittleNest-VR" 
                            title="GitHub" 
                            logo={FaGithub}
                        />
                    </div>
                </div>
            </div>
        </>
    );
}