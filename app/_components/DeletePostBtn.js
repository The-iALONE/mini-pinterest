"use client"
import {useRouter} from "next/navigation";

export default function DeletePostBtn({id}) {
    const router = useRouter();
    async function handleClick() {
        if(confirm("are you sure?")){
            const res = await fetch(`/api/posts/${id}`, {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id })
            });
            
            if(res.ok) {
                router.push("/dashboard");
                router.refresh();
            } else {
                alert("delete failed!")
            }
        }
    }
    return <button onClick={handleClick} className="absolute bottom-3 left-3 flex items-center gap-2 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1.5 w-fit text-white text-sm font-medium truncate" >Delete</button>
}