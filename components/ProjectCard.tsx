type ProjectCardProps = {
  image?: string;
  category: string;
  title: string;
  description: string;
  url: string
};

export default function ProjectCard({
  image,
  category,
  title,
  description,
  url,
}: ProjectCardProps) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="block group">
        <div className="flex gap-10 cursor-pointer">
            {/* Image */}
            <div className="w-[400px] aspect-[1/0.5] bg-[var(--project_container)] rounded-lg overflow-hidden transition duration-300 hover:scale-[1.02] ">
                {image && (
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover"
                />
                )}
            </div>

            {/* Text */}
            <div className="flex flex-col w-[400px]">
                <p className="font-inter font-bold mb-4">
                {category}
                </p>

                <p className="font-sora font-bold text-3xl mb-4">
                {title}
                </p>

                <p className="font-inter text-gray-500 dark:text-gray-400">
                {description}
                </p>
            </div>
        </div>
    </a>
    
  );
}
