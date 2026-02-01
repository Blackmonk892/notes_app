import dbConnect from "@/lib/db";
import Image from "next/image";

export default async function Home() {
  await dbConnect();
  return (
    <div classname="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Notes App</h1>
    </div>
  );
}
