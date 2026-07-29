import DashboardPostCard from "@/app/_components/DashboardPostCard";
import { getAllUserPostsByUserID } from "@/app/_lib/db";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";
import Link from "next/link";

async function Dashboard() {
    const session = await getServerSession(authOptions);
    const posts = await getAllUserPostsByUserID(session.user.id);
    const PRIORITY_COUNT = 12;
return (
<main className="container mx-auto flex flex-col justify-between items-center">
    <>
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-neutral-100">
            My posts
        </p>
        <div className="container mx-auto px-4 flex flex-row justify-center mt-4">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-5 w-full">
                {posts.map((post, index) => (
                  <DashboardPostCard key={post.id} {...post} priority={index < PRIORITY_COUNT} />
            ))}
            </div>
        </div>
        <Link
            href="dashboard/create-post"
            className="fixed bottom-4 left-4 right-4 z-20 flex items-center justify-center w-12 h-12 bg-black/25 backdrop-blur-sm rounded-full border-1 border-navy-400/25 text-navy-50 text-2xl font-bold hover:bg-black/80 transition-colors duration-200 shadow-lg"
        >
        +
        </Link>
    </>
</main>
)
}
export default Dashboard;