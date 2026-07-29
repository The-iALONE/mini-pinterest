import Image from 'next/image';
import Link from 'next/link';

export default function PostCard({ id, imageUrl, caption, fullName, avatar, priority}) {
  const avatarSrc = avatar || "/postImages/DefaultAvatar.png";
  return (
    <div className="w-full max-w-full relative group cursor-pointer rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
      <Link href={`/post/${id}`} className='w-full'>
      <div className="relative w-full" style={{ aspectRatio: '4/5' }}>
        <Image
          src={imageUrl}
          alt={caption}
          fill
          loading={priority ? "eager" : "lazy"}
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
      </div>
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
      <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1.5 w-fit">
        <div className="relative w-8 h-8">
          <Image
            src={avatarSrc}
            alt={fullName}
            fill
            sizes='40px'
            className="rounded-full border-2 border-white object-cover"
          />
        </div>
        <span className="text-white text-sm font-medium truncate">{fullName}</span>
      </div>
      </Link>
    </div>
  );
}