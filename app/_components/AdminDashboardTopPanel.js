export default function AdminDashboardTopPanel(){
    return <div className="w-full max-w-3xl flex justify-between flex-row-reverse">
        <div className="flex gap-5">
            <button className="w-20 h-10 bg-navy-400/90 text-neutral-200 text-shadow-2xs rounded-sm cursor-pointer" >
                Users
            </button>
            <button className="w-20 h-10 bg-navy-400/30 text-neutral-200 text-shadow-2xs rounded-sm cursor-pointer"  >
                Posts
            </button>
        </div>
        <div>
            <input type="search" placeholder="Search.."></input>
            <button type="search" ></button>
        </div>
    </div>
}