type ProjectCardProps = {
  title: string;
  description: string;
};

export default function ProjectCard({
  title,
  description,
}: ProjectCardProps) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">

      {/* IMAGE AREA */}
      <div className="h-40 bg-gradient-to-br from-pink-200 via-purple-200 to-pink-100"></div>

      {/* CONTENT */}
      <div className="p-5">

        <h2 className="text-lg font-semibold text-gray-800 group-hover:text-pink-500 transition">
          {title}
        </h2>

        <p className="text-sm text-gray-500 mt-2 leading-relaxed">
          {description}
        </p>

        {/* BUTTON */}
        <button className="mt-5 px-4 py-2 text-sm rounded-lg bg-pink-500 text-white hover:bg-pink-600 transition">
          View Project
        </button>

      </div>
    </div>
  );
}