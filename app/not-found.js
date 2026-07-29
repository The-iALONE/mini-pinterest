import Link from "next/link";

function NotFound() {
  return (
    <main className="text-center space-y-6 my-auto flex flex-col justify-center">
      <h1 className="text-3xl text-navy-50">
        This page could not be found :(
      </h1>
      <Link href='/' className="inline-block w-full bg-navy-700 text-white p-2 rounded">Go back home</Link>
    </main>
  );
}

export default NotFound;
