import Link from "next/link";

export const metadata = {
  title: "Select your dashboard",
  description: "Powerd by i ALONE",
};

export default async function Home() {

  return (
    <div className="size-full flex justify-center items-center">
        <div className="w-full max-w-lg bg-navy-400 h-fit flex flex-col gap-2.5 backdrop-blur-md shadow rounded p-2">
            <div className="flex flex-col">
                <span className="text-navy-50/80 text-shadow-2xs text-left">Welcome</span>
                <span className="text-navy-50/80 text-shadow-2xs text-left ml-3">Please select your dashboard</span>
            </div>
            <Link href="/admin/dashboard" className="w-full h-10 text-navy-50 flex justify-center items-center bg-navy-700 rounded-md" >
                Admin panel
            </Link>
            <Link href="/dashboard" className="w-full h-10 text-navy-50 flex justify-center items-center bg-navy-700 rounded-md">
                My Account
            </Link>
        </div>
    </div>
  );
}
