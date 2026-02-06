import Reveal from "@/components/Reveal";

export default function MyCV () {
    return (
        <main className="py-10">
            <div className="">
                {/* Title */}
                <Reveal id="mycv_header">
                <p className="text-5xl font-bold">
                    My CV
                </p>
                </Reveal>

                
                <div className="flex flex-col items-center justify-center py-10"> 
                    {/* CV Preview */}
                    
                    <div className="w-full max-w-[600px] aspect-[210/297] bg-[var(--project_container)] mb-6 rounded-lg">
                    </div>
                    

                    <Reveal id="mycv_download_button">
                    <button className="px-6 py-2 rounded-full bg-gradient-to-r from-[color:var(--primary)] to-[color:var(--accent)] text-black font-semiboldtransition-all duration-300 hover:scale-110 hover:shadow-xl active:scale-95">
                        <p className=" text-[var(--background)]">
                            Download CV
                        </p>
                    </button>
                    </Reveal>
                </div>
            </div>

            
            
        </main>
        
    );
}