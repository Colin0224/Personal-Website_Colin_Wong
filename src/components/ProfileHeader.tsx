import Link from "next/link";
import {Github, FileText, Linkedin, Mail} from 'lucide-react';


export function ProfileHeader(){
    return(
        <header className="fixed top-0 left-0 w-full h-16 bg-slate-800 text-white z-50 flex items-center justify-between px-[20vw]"> 
        {/* Left side: Text Info */}
        <div>
            <h1 className = " text-lg font-semibold tracking-tight ">Colin Wong</h1>
        </div>
        {/* Right side : Actions */}
            {/* Resume */}
            <div className = "flex flex-row "> 
            <Link href="/Colin_Wong_resume.pdf" target="_blank" rel="noopener noreferrer" className="p-2 group">
                    <FileText className="h-5 w-5 text-white transition-colors group-hover:text-[#c2cdfebe]" />
            </Link>
            {/* Github */}
            <Link href="https://github.com/Colin0224" target="_blank" className="p-2 group">
                    <Github className="h-5 w-5 text-white transition-colors group-hover:text-[#2b3137]" />
            </Link>
            {/* Linkedin */}
            <Link href="https://www.linkedin.com/in/wong-colin/" target="_blank" className="p-2 group">
                    <Linkedin className="h-5 w-5 text-white transition-colors group-hover:text-[#0077B5]" />
            </Link>
            {/* Email */}
            <Link href="mailto:colinwong0224@gmail.com" target="_blank" className="p-2 group">
                    <Mail className="h-5 w-5 text-white transition-colors group-hover:text-[#f5cae0]" />
            </Link>
        </div>
        </header>
    )
}