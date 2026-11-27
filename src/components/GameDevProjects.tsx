import { FaGithub } from "react-icons/fa";
import { FaItchIo } from "react-icons/fa";
import { FaFigma } from "react-icons/fa";
import { TbPropeller } from "react-icons/tb";
import { RiNotionFill } from "react-icons/ri";
import { CTAButton } from "./custom-ui/CTAButton";

export default function GameDevProjects() {
    return (
        <>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 lg:grid-cols-3 gap-12 sm:gap-0 lg:gap-8 pt-4 pb-12'>
                <img src="https://raw.githubusercontent.com/ichsan-frds/Image-Repo/refs/heads/main/AgainAgainAgainCoverPhoto.png" alt="Unity Body Count"
                    className='bg-slate-200 col-span-1 md:col-span-2 lg:col-span-1 rounded-md object-cover w-full aspect-square sm:w-[256px] sm:h-[256px]' />
                <div className='flex-col md:col-span-3 lg:col-span-2 space-y-3'>
                    <div className='flex gap-x-6 sm:text-sm md:text-base text-slate-600'>
                        <time dateTime="2025-06-18" className='flex gap-x-2 text-sm text-slate-400'>Nov 26, 2026</time>
                        <span className='flex gap-x-2 text-xs self-center'>Miro</span>
                        <span className='flex gap-x-2 text-xs self-center'>Unity</span>
                        <span className='flex gap-x-2 text-xs self-center'>C#</span>
                    </div>
                    <h1 className='font-medium text-lg leading-7 tracking-wide'>...Again ...Again ...Again</h1>
                    <h2 className='font-medium text-sm'>Game Designer, Technical Artist, and Developer</h2>
                    <h2 className='text-sm text-slate-600 tracking-wide'>A story-driven visual novel where Anin, three days from graduation and desperate to hold on to life with her friends, tries a rumored calendar ritual to repeat a day—only to discover that her wish comes with a price.</h2>
                    <div className="flex flex-wrap gap-2 pt-1">
                        {["Story-driven", "Visual Novel", "Choices Matters", "Exploration"].map((genre) => (
                            <span
                                key={genre}
                                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
                            >
                                {genre}
                            </span>
                        ))}
                    </div>
                    <div className="flex gap-8">
                        <CTAButton
                            href="https://testflight.apple.com/join/8AwGTXF3"
                            title="Testflight"
                            logo={TbPropeller}
                        />
                    </div>
                </div>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 lg:grid-cols-3 gap-12 sm:gap-0 lg:gap-8 pt-4 pb-12'>
                <img src="https://raw.githubusercontent.com/ichsan-frds/Image-Repo/refs/heads/main/BodyCountCoverPhoto.png" alt="Unity Body Count"
                    className='bg-slate-200 col-span-1 md:col-span-2 lg:col-span-1 rounded-md object-cover w-full aspect-square sm:w-[256px] sm:h-[256px]' />
                <div className='flex-col md:col-span-3 lg:col-span-2 space-y-3'>
                    <div className='flex gap-x-6 sm:text-sm md:text-base text-slate-600'>
                        <time dateTime="2025-06-18" className='flex gap-x-2 text-sm text-slate-400'>Sept 28, 2026</time>
                        <span className='flex gap-x-2 text-xs self-center'>Figma</span>
                        <span className='flex gap-x-2 text-xs self-center'>Miro</span>
                        <span className='flex gap-x-2 text-xs self-center'>Unity</span>
                        <span className='flex gap-x-2 text-xs self-center'>C#</span>
                    </div>
                    <h1 className='font-medium text-lg leading-7 tracking-wide'>Body Count: Shibuya Crossing</h1>
                    <h2 className='font-medium text-sm'>Game Designer and Developer</h2>
                    <h2 className='text-sm text-slate-600 tracking-wide'>Body Count is an iOS crowd-spotting game set in the bustle of Shibuya. Read the target’s traits, tap the right person, and use upgrades and special passersby to reach each wave’s score target before your catches run out.</h2>
                    <div className="flex flex-wrap gap-2 pt-1">
                        {["Arcade", "Casual", "Hidden Object", "Roguelike"].map((genre) => (
                            <span
                                key={genre}
                                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
                            >
                                {genre}
                            </span>
                        ))}
                    </div>
                    <div className="flex gap-8">
                        <CTAButton
                            href="https://batangkayu.itch.io/body-count-shibuya-crossing"
                            title="Itch.io"
                            logo={FaItchIo}
                        />
                        <CTAButton
                            href="https://testflight.apple.com/join/7S21PHFq"
                            title="Testflight"
                            logo={TbPropeller}
                        />
                    </div>
                </div>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 lg:grid-cols-3 gap-12 sm:gap-0 lg:gap-8 pt-4 pb-12'>
                <img src="https://raw.githubusercontent.com/ichsan-frds/Image-Repo/refs/heads/main/TCGCoverPhoto.png" alt="Godot TCG"
                    className='bg-slate-200 col-span-1 md:col-span-2 lg:col-span-1 rounded-md object-cover w-full aspect-square sm:w-[256px] sm:h-[256px]' />
                <div className='flex-col md:col-span-3 lg:col-span-2 space-y-3'>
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
                    <div className="flex flex-wrap gap-2 pt-1">
                        {["Action", "Card Battler", "Deckbuilding"].map((genre) => (
                            <span
                                key={genre}
                                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
                            >
                                {genre}
                            </span>
                        ))}
                    </div>
                    <div className="flex gap-8">
                        <CTAButton
                            href="https://testflight.apple.com/join/yNDMBs97"
                            title="Testflight"
                            logo={TbPropeller}
                        />
                        <CTAButton
                            href="https://app.notion.com/p/GDD-Phase-1-Export-3cdc6156fb328097b85ff27d1ca85861?source=copy_link"
                            title="Notion"
                            logo={RiNotionFill}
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
                    className='bg-slate-200 col-span-1 md:col-span-2 lg:col-span-1 rounded-md object-cover w-full aspect-square sm:w-[256px] sm:h-[256px]' />
                <div className='flex-col md:col-span-3 lg:col-span-2 space-y-3'>
                    <div className='flex gap-x-6 sm:text-sm md:text-base text-slate-600'>
                        <time dateTime="2025-06-18" className='flex gap-x-2 text-sm text-slate-400'>July 04, 2026</time>
                        <span className='flex gap-x-2 text-xs self-center'>Figma</span>
                        <span className='flex gap-x-2 text-xs self-center'>Notion</span>
                        <span className='flex gap-x-2 text-xs self-center'>Unity</span>
                        <span className='flex gap-x-2 text-xs self-center'>C#</span>
                    </div>
                    <h1 className='font-medium text-lg leading-7 tracking-wide'>Warnet: War on the Bandwidth</h1>
                    <h2 className='font-medium text-sm'>Game Designer & Developer</h2>
                    <h2 className='text-sm text-slate-600 tracking-wide'>Sneakily download massive files in this 2D comedy stealth game set in a nostalgic early-2000s Indonesian internet café, while avoiding the watchful eyes of the Operator (OP Warnet) before your session runs out.</h2>
                    <div className="flex flex-wrap gap-2 pt-1">
                        {["Comedy/Parody", "Point & Click", "Stealth", "Visual Novel"].map((genre) => (
                            <span
                                key={genre}
                                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
                            >
                                {genre}
                            </span>
                        ))}
                    </div>
                    <div className="flex gap-8">
                        <CTAButton
                            href="https://batangkayu.itch.io/warnet"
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
                    className='bg-slate-200 col-span-1 md:col-span-2 lg:col-span-1 rounded-md object-cover w-full aspect-square sm:w-[256px] sm:h-[256px]' />
                <div className='flex-col md:col-span-3 lg:col-span-2 space-y-3'>
                    <div className='flex gap-x-6 sm:text-sm md:text-base text-slate-600'>
                        <time dateTime="2025-06-18" className='flex gap-x-2 text-sm text-slate-400'>June 18, 2025</time>
                        <span className='flex gap-x-2 text-xs self-center'>Unity</span>
                        <span className='flex gap-x-2 text-xs self-center'>C#</span>
                        <span className='flex gap-x-2 text-xs self-center'>Blender</span>
                    </div>
                    <h1 className='font-medium text-lg leading-7 tracking-wide'>LittleNest</h1>
                    <h2 className='font-medium text-sm'>Game Developer</h2>
                    <h2 className='text-sm text-slate-600 tracking-wide'>LittleNest is an interactive VR simulation that lets players experience the challenges of childcare firsthand through an immersive, hands-on learning experience.</h2>
                    <div className="flex flex-wrap gap-2 pt-1">
                        {["Simulation", "VR"].map((genre) => (
                            <span
                                key={genre}
                                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
                            >
                                {genre}
                            </span>
                        ))}
                    </div>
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