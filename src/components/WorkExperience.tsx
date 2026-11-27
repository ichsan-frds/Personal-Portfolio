import { Avatar, AvatarImage } from "../components/ui/avatar"

export default function WorkExperience(){
    return (
        <>
            <div className="flex flex-col pb-8 gap-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-y-4">
                    <div className="flex items-center gap-4 md:block">
                        <Avatar className="h-12 w-12 bg-slate-200 md:hidden">
                            <AvatarImage src="https://raw.githubusercontent.com/ichsan-frds/Image-Repo/refs/heads/main/AppleDevAcademy_50px.png" />
                        </Avatar>
                        <div>
                            <h3 className='font-bold'>Apple Developer Academy @ BINUS - Bali</h3>
                            <h3 className='text-slate-600'>iOS & Game Development</h3>
                        </div>
                    </div>
                    <Avatar className="h-12 w-12 bg-slate-200 justify-self-center self-center hidden md:block">
                        <AvatarImage src="https://raw.githubusercontent.com/ichsan-frds/Image-Repo/refs/heads/main/AppleDevAcademy_50px.png" />
                    </Avatar>
                </div>
                <div className="md:ml-6 md:pl-6 md:border-l md:border-slate-200 flex flex-col gap-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-y-2">
                        <div className="md:col-span-2">
                            <h4 className="font-semibold text-slate-600">Junior iOS Developer</h4>
                        </div>
                        <span className="justify-self-end self-center text-slate-600">March 2026 - Present</span>
                        <p className="md:col-span-3 text-sm text-slate-400 leading-7 mt-2">
                            Successfully selected from over 6.600 applicants as one of the 220 participants in Cohort 2, with 3.3% acceptance rate. Apple Developer Academy @ BINUS - Bali is one of the two International Academy and the most diverse cohort Academy in the world. <br/>
                            • Developed a total of 7 apps & 1 interactive prototype across iOS, watchOS, and macOS using SwiftUI, SwiftData, HealthKit, WatchConnectivity, ARKit, RealityKit, AVFoundation, as well as Unity and Godot engines. <br/>
                            • Successfully launched 4 apps onto TestFlight: Zony (an iOS/watchOS workout monitoring application for children with asthma), Little StAR (an interactive iOS AR storybook), The Chronicles of Gilbert (TCG) (a macOS action deckbuilding video game), and ...Again ...Again ...Again (an iOS story-driven visual novel game). <br/>
                            • Responsible for developing core interactive gamification features across 2 apps to drive user interaction.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-y-2">
                        <div className="md:col-span-2">
                            <h4 className="font-semibold text-slate-600">Junior Game Designer & Developer</h4>
                        </div>
                        <span className="justify-self-end self-center text-slate-600">June 2026 - Present</span>
                        <p className="md:col-span-3 text-sm text-slate-400 leading-7 mt-2">
                            • Developed 2 PC and 2 mobile games from ideation to deployment, creating Game Design Documents (GDDs) as a single source of truth for developers, artists, and sound engineers, while directly contributing to core game development as a developer. <br/>
                            • Published one title in an international game jam, achieving 6th place, and published another to a national game jam, securing a Top 91 placement. <br />
                            • Showcased at a high-traffic expo, maintaining a continuously packed booth for two hours straight while gathering actionable player feedback to drive post-exhibition refinements.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-y-2">
                        <div className="md:col-span-2">
                            <h4 className="font-semibold text-slate-600">Junior Game Producer</h4>
                        </div>
                        <span className="justify-self-end self-center text-slate-600">July 2026 - August 2026</span>
                        <p className="md:col-span-3 text-sm text-slate-400 leading-7 mt-2">
                            • Transitioned into the Game Producer role following the completion and continuous refinement of the Game Design Document (GDD), made sure the deliverables from the execution phase aligns perfectly with the GDD. <br />
                            • Monitored project timelines, and strictly guarded scope to ensure all technical and creative outputs aligned with the original design specifications while meeting the project deadlines.
                        </p>
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 pb-8 gap-y-4">
                <div className="flex items-center gap-4 md:block">
                    <Avatar className="h-12 w-12 bg-slate-200 md:hidden">
                        <AvatarImage src="https://raw.githubusercontent.com/ichsan-frds/Image-Repo/refs/heads/main/ParagonCorp_50px.png" />
                    </Avatar>
                    <div>
                        <h3 className='font-bold'>ParagonCorp</h3>
                        <h3 className='text-slate-600'>Technology Solution Intern - Finance</h3>
                    </div>
                </div>
                    <Avatar className="h-12 w-12 bg-slate-200 justify-self-center self-center hidden md:block">
                        <AvatarImage src="https://raw.githubusercontent.com/ichsan-frds/Image-Repo/refs/heads/main/ParagonCorp_50px.png" />
                    </Avatar>
                    <h3 className="md:justify-self-end self-center text-slate-600">October 2025 - December 2025</h3>
                    <p className="md:col-span-3 text-sm text-slate-400 leading-7">
                        Played a crucial role in the BRAVE Transformation Project, a large–scale IT infrastructure transition impacting end-to-end business processes across ParagonCorp’s ecosystem. <br />
                        • Collaborated with 30+ developers and finance users across six finance products to support development, testing, and deployment activities. <br />
                        • Served as a communication anchor between developers and users — facilitating requirement alignment, coordinating feedback loops, and actively participating in testing from both the technical and user perspective. <br />
                        • Developed and maintained 12 user guides and video tutorials covering six finance products, helping new and existing users navigate ParagonCorp’s finance surrounding applications.
                    </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 pb-8 gap-y-4">
                <div className="flex items-center gap-4 md:block">
                    <Avatar className="h-12 w-12 bg-slate-200 md:hidden">
                        <AvatarImage src="https://raw.githubusercontent.com/ichsan-frds/Image-Repo/refs/heads/main/IDX_50px.png" />
                    </Avatar>
                    <div>
                        <h3 className='font-bold'>ID/X Partners</h3>
                        <h3 className='text-slate-600'>Project-Based Virtual Intern : Data Scientist ID/X Partners x Rakamin Academy</h3>
                    </div>
                </div>
                    <Avatar className="h-12 w-12 bg-slate-200 justify-self-center self-center hidden md:block">
                        <AvatarImage src="https://raw.githubusercontent.com/ichsan-frds/Image-Repo/refs/heads/main/IDX_50px.png" />
                    </Avatar>
                    <h3 className="md:justify-self-end self-center text-slate-600">January 2025 - February 2025</h3>
                    <p className="md:col-span-3 text-sm text-slate-400 leading-7">
                        • Considered an Excellent Student with overall score of 85.04 <br />
                        • Completed 32+ tasks, which my role involves Data Understanding, Visualizing Exploratory Data Analysis, Preparing the Data for training, making Pipeline for Model Training, Evaluate Trained Model, and has made a Data Credit Risk Prediction Model for Final Project. <br />
                        • Completed the internship remotely, which takes discipline and resiliency.
                    </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 pb-8 gap-y-4">
                <div className="flex items-center gap-4 md:block">
                    <Avatar className="h-12 w-12 bg-slate-200 md:hidden">
                        <AvatarImage src="https://raw.githubusercontent.com/ichsan-frds/Image-Repo/refs/heads/main/Bangkit_Academy_50px.png" />
                    </Avatar>
                    <div>
                        <h3 className='font-bold'>Bangkit Academy led by Google, Goto, & Traveloka</h3>
                        <h3 className='text-slate-600'>Machine Learning Cohort</h3>
                    </div>
                </div>
                <Avatar className="h-12 w-12 bg-slate-200 justify-self-center self-center hidden md:block">
                    <AvatarImage src="https://raw.githubusercontent.com/ichsan-frds/Image-Repo/refs/heads/main/Bangkit_Academy_50px.png" />
                </Avatar>
                <h3 className="md:justify-self-end self-center text-slate-600">September 2024 - December 2024</h3>
                <p className="md:col-span-3 text-sm text-slate-400 leading-7">
                    • Full Graduate with overall score of 87.00 (A) and 100% Student's attendance <br />
                    • Completed 20+ courses and received 20+ certificates in the fields of Data, Machine Learning, Deep Learning, etc. <br />
                    • Completed a Capstone Project with a product output titled Agriclime, an Android-based weather app specifically designed for farmers, in collaboration with 6 other individuals across three Bangkit Academy Learning Paths: Mobile Development, Cloud Computing, and Machine Learning Cohort. <br />
                    • Completed six soft skills mentoring sessions and various assignments throughout the program duration.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 pb-8 gap-y-4">
                <div className="flex items-center gap-4 md:block">
                    <Avatar className="h-12 w-12 bg-slate-200 md:hidden">
                        <AvatarImage src="https://raw.githubusercontent.com/ichsan-frds/Image-Repo/refs/heads/main/Unpad_50px.png" />
                    </Avatar>
                    <div>
                        <h3 className="font-bold">Universitas Padjajaran</h3>
                        <h3 className='text-slate-600'>Laboratory Teaching Assistant</h3>
                    </div>
                </div>
                <Avatar className="h-12 w-12 bg-slate-200 justify-self-center self-center hidden md:block">
                    <AvatarImage src="https://raw.githubusercontent.com/ichsan-frds/Image-Repo/refs/heads/main/Unpad_50px.png" />
                </Avatar>
                <h3 className="md:justify-self-end self-center text-slate-600">February 2024 - December 2024</h3>
                <p className="md:col-span-3 text-sm text-slate-400 leading-7">
                    • Conducted two-hour lecture session per week and ensured the students understand both the theory and practice of the material presented <br />
                    • Created Midterms exam questions and supervise midterms to ensure student fairness <br />
                    • Offered guidance and assistance on class final projects to students and test the final results of their projects as graduation standards <br /><br />
                    Subjects that i taught : <br />
                    - Data Structures (Feb 2024 - June 2024) <br />
                    - Object Oriented Programming (Sept 2024 - Dec 2024)
                </p>
            </div>
        </>
    );
}