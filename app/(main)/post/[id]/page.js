import PostPage from "@/app/_components/PostPage";
import { getPostByID } from "@/app/_lib/db";

export const metadata = {
  title: "Mini pin | post",
  description: "Powered by i ALONE",
};

export default async function Page({ params }) {
  const { id } = await params;
  const post = await getPostByID(id);

  if (!post) {
    return <div className="text-center mt-20 text-red-500">پست یافت نشد</div>;
  }

  const { avatar, caption, downloadsCount, fullName, imageUrl, likesCount, username } = post;
  const avatarSrc = avatar || "/postImages/DefaultAvatar.png";

  return (
    <div>
      <PostPage avatarSrc={avatarSrc} imageUrl={imageUrl} fullName={fullName} caption={caption} username={username} likesCount={likesCount}  />
    </div>
  );
}