export default function PostPage({avatarSrc, imageUrl, fullName, caption, username, likesCount, downloadsCount }) {
    return <div className="md:max-w-xl mx-auto px-4">
        <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md">
          <img
            src={imageUrl}
            alt={caption || "post image"}
            className="w-full h-auto block"
          />
          <div className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                <img
                  src={avatarSrc}
                  alt={fullName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-semibold text-gray-800 dark:text-white">{fullName || username}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">@{username}</p>
              </div>
            </div>

            {caption && (
              <p className="mt-3 text-gray-700 dark:text-gray-300 leading-relaxed">
                {caption}
              </p>
            )}

            <div className="flex gap-4 mt-3 text-sm text-gray-600 dark:text-gray-400">
              <span>❤️ {likesCount || 0} likes</span>
              <span>⬇️ {downloadsCount || 0} downloads</span>
            </div>
          </div>
        </div>
      </div>
}