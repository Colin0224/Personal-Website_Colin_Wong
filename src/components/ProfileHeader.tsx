import Link from "next/link";
import {Github, FileText, Linkedin, Mail} from 'lucide-react';


export function ProfileHeader(){
    return(
        <header className="fixed top-0 left-0 z-50 w-full bg-slate-800/95 text-white backdrop-blur-sm">
            <div className="mx-auto flex h-16 w-full max-w-3xl items-center justify-between px-5 sm:px-8">
                {/* Left side: Text Info */}
                <div>
                    <h1 className = "text-base font-semibold tracking-tight sm:text-lg">Colin Wong</h1>
                </div>
                {/* Right side : Actions */}
                <div className = "flex flex-row items-center"> 
                    {/* Resume */}
                    <Link href="/Colin_Wong_resume.pdf" target="_blank" rel="noopener noreferrer" className="p-2 group">
                        <FileText className="h-4 w-4 text-white transition-colors group-hover:text-[#c2cdfebe] sm:h-5 sm:w-5" />
                    </Link>
                    {/* Github */}
                    <Link href="https://github.com/Colin0224" target="_blank" rel="noopener noreferrer" className="p-2 group">
                        <Github className="h-4 w-4 text-white transition-colors group-hover:text-[#2b3137] sm:h-5 sm:w-5" />
                    </Link>
                    {/* Linkedin */}
                    <Link href="https://www.linkedin.com/in/wong-colin/" target="_blank" rel="noopener noreferrer" className="p-2 group">
                        <Linkedin className="h-4 w-4 text-white transition-colors group-hover:text-[#0077B5] sm:h-5 sm:w-5" />
                    </Link>
                    {/* Email */}
                    <Link href="mailto:colinwong0224@gmail.com" target="_blank" rel="noopener noreferrer" className="p-2 group">
                        <Mail className="h-4 w-4 text-white transition-colors group-hover:text-[#f5cae0] sm:h-5 sm:w-5" />
                    </Link>
                </div>
            </div>
        </header>
    )
}
