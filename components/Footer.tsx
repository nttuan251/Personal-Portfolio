import { Github, Linkedin, Mail, Facebook } from "lucide-react";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="flex flex-col justify-center items-center border-t py-6 gap-4 max-w-7xl mx-auto">
                <div>
                    Reach me out
                </div>
                

                {/* Social Media Links */}
                <div className="flex items-center space-x-10">
                    <a href="https://www.facebook.com/nguyen.tuan.726272/" target="_blank" rel="noopener noreferrer">
                        <Facebook size={24} />
                    </a>

                    <a href="https://github.com/nttuan251" target="_blank" rel="noopener noreferrer">
                        <Github size={24} />
                    </a>

                    <a href="https://www.linkedin.com/in/tuan-nguyen-thanh-10018a302/" target="_blank" rel="noopener noreferrer">
                        <Linkedin size={24} />
                    </a>

                    <a href="mailto:work.tuanthanh@gmail.com">
                        <Mail size={24} />
                    </a>

                </div>

                {/* Copyright */}
                <div className="text-sm">
                    © Nguyen Thanh Tuan made this portfolio.
                </div>          
            </div>

            
        </footer>
    );
}