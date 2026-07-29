import Image from 'next/image';
import Link from 'next/link';

export default function DashboardPostCard({ id, imageUrl, caption, fullName, avatar, priority}) {
  const avatarSrc = avatar || "/postImages/DefaultAvatar.png";
  return (
    <div className="break-inside-avoid">
      <div className="w-full max-w-full relative group cursor-pointer rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
        <Link href={`/dashboard/post/${id}`} className='w-full'>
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
        </Link>
      </div>
    </div>
  );
}