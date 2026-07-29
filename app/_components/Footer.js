function Footer(){
    return (
    <div
        className="flex w-full items-center justify-center bg-black-50/5 backdrop-blur-md p-3.5"
        style={{backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E")`}}
    >
        <span className="text-neutral-100 rtl" dir="ltr">Made with 🤍</span>
    </div>
)}
export default Footer;