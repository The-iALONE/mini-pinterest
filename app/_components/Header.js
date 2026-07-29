"use client"
import { useSession } from "next-auth/react";
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect } from "react";

function Header(){
    const { data: session, status } = useSession();
    const isLoading = status === "loading";
    const router = useRouter ();
    const pathname = usePathname();

    const handleAccountClick = () => {
        if (!session) {
            router.push("/login");
        } else {
            const role = session.user?.role;
            if (role === "admin") {
                router.push("/dashbordselection/");
            } else {
                router.push("/dashboard");
            }
        }
    };

    function handleBack(){
        router.back();
    }

    return (
    <header style={{backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E")`}}
          className="bg-navy-50/5 backdrop-blur-md"
          >
            <div className="container mx-auto px-4 h-16 flex items-center gap-5 p-6">
                {pathname != "/dashboard" && pathname != "/admin/dashboard" &&
                <div className="shrink-0">
                    <Link href="/">
                        <span className="text-neutral-100">Mini pin</span>
                    </Link>
                </div>}
            <div>
                {pathname == "/" && <button onClick={handleAccountClick} className="flex flex-row text-neutral-100 bg-navy-900/15 p-2 rounded-md cursor-pointer">
                    {isLoading? "Loading" : (session ? "Account" : 
                    <>Login
                    <span className="mr-1 text-neutral-300">| Sing Up</span></>)}
                </button>}
                {
                    pathname == "/dashboard" && <Link href="dashboard/settings" className="text-neutral-100 bg-navy-900/15 p-2.5 rounded-md cursor-pointer">settings</Link>    
                }
            </div>
            <div className="flex justify-end grow">
                {pathname != "/" &&
                <button onClick={handleBack} className="flex flex-row text-neutral-100 bg-navy-900/15 p-2 rounded-md cursor-pointer">
                    <span className="mr-1 text-neutral-300">Back</span>
                </button>}
            </div>
        </div>
    </header>
)}

export default Header;