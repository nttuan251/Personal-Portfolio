"use client";


import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";

const navItems = [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/projects" },
    { name: "My CV", href: "/mycv" },
];

export default function Navbar() {
    const pathname = usePathname();
    return (
        <nav className="sticky top-0 z-50 backdrop-blur">
            <div className="flex justify-between items-center px-8 py-4 border-b max-w-7xl mx-auto">
                {/* Logo / Name */}
                <div className="text-2xl font-bold">
                    <Link href="/" scroll={false} className="inline-block transition duration-150 hover:opacity-80 active:scale-95">
                    <div className="flex gap-2">
                        <p>Nguyen </p>
                        <p className="text-[var(--primary)]">Thanh Tuan </p>
                    </div>
                    
                    
                    </Link>
                </div>
                
                {/* Menu */}
                <div className="flex justify-between space-x-15 font-semibold">


                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        
                        return (
                        <Link
                            key={item.href}
                            href={item.href}
                            scroll={false}
                            className={`
                            relative group transition-all duration-300
                            ${isActive 
                                ? "text-lg font-bold"
                                : ""}
                            `}
                        >
                            {item.name}

                            {/* Underline */}
                            <span
                            className={`
                                absolute left-0 -bottom-1 h-[2px] w-full bg-[#16745E]
                                transition-all duration-300
                                ${isActive
                                ? "opacity-100 scale-x-100"
                                : "opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100"}
                            `}
                            style={{ transformOrigin: "center" }}
                            />
                        </Link>
                        );
                        
                    })}       

                    <ThemeToggle />
                </div>
            </div>

        
        </nav>
    );
}