import Link from "next/link";
import DeletePostBtn from "./DeletePostBtn";

export function DashboardPost({id, caption, imageUrl}) {
    return <div className="relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md">
          <Link href={`/dashboard/post/edit/${id}`} className="absolute bottom-3 left-21 flex items-center gap-2 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1.5 w-fit">
            <span className="text-white text-sm font-medium truncate">Edit</span>
          </Link>
          <DeletePostBtn id={id} />
          <img
            src={imageUrl}
            alt={caption || "post image"}
            className="w-full h-auto block"
          />
          <div className="p-4">
            {caption && (
              <p className="mt-3 text-gray-700 dark:text-gray-300 leading-relaxed text-justify max-w-40 md:max-w-sm">
                {caption}
              </p>
            )}
          </div>
        </div>
}