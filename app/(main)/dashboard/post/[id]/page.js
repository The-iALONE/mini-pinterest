import { DashboardPost } from "@/app/_components/DashboardPost";
import { getPostByID } from "@/app/_lib/db";
import { Suspense } from "react";

export const metadata = {
  title: "Mini pin | post",
  description: "Powered by i ALONE",
};

export default async function Page({ params }) {
  const { id } = await params;
  const post = await getPostByID(id);

  if (!post) {
    return <div className="text-center mt-20 text-red-500">Post Not Found</div>;
  }

  const { avatar, caption, downloadsCount, fullName, imageUrl, likesCount, username } = post;

  return (
    <div>
      <div className="md:max-w-xl mx-auto px-4">
        <Suspense fallback={<div className="text-center mt-20 text-navy-200">Getting post info</div>}>
          <DashboardPost id={id} imageUrl={imageUrl} caption={caption} />
        </Suspense>
      </div>
    </div>
  );
}