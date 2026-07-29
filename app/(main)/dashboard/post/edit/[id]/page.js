// app/post/edit/[id]/page.js
import EditPostForm from "@/app/_components/EditPostForm";
import { getPostByID } from "@/app/_lib/db";
import { Suspense } from "react";

export const metadata = {
  title: "Mini pin | post",
  description: "Powered by i ALONE",
};

export default async function EditPostPage({ params }) {
  const { id } = await params;
  const post = await getPostByID(id);
  const postId = Number(id);

  if (!post) {
    return <div className="text-center mt-20 text-red-500">Post not found</div>;
  }
  return (
    <Suspense fallback={<div className="text-center mt-20 text-navy-200">Getting post info</div>}>
      <EditPostForm post={post} postId={postId} />
    </Suspense>
  );
}