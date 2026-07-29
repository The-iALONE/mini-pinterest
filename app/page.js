import Image from "next/image";
import { getAllPostsWithUser } from "./_lib/db";
import PostCard from "./_components/PostCard";

export const metadata = {
  title: "Mini pin",
  description: "Powerd by i ALONE",
};

export default async function Home() {

  const posts = await getAllPostsWithUser();
  const PRIORITY_COUNT = 12;

  return (
    <>
      <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-neutral-100">
        Explore wwp
      </p>
      <div className="container mx-auto px-4 flex flex-row justify-center mt-4">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-5 w-full">
          {posts.map((post, index) => (
          <div key={post.id} className="break-inside-avoid">
            <PostCard {...post} priority={index < PRIORITY_COUNT} />
          </div>
        ))}
        </div>
      </div>
    </>
  );
}
