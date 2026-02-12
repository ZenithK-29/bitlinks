import Image from "next/image";
import { Poppins } from "next/font/google";
import Link from "next/link";

const poppins = Poppins({
      subsets: ['latin'],
      display: 'swap',
      variable: '--font-poppins',
      weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900']
    });

export default function Home() {
  return (
    <main className="bg-purple-100">
      <section className="grid grid-cols-2 h-[50vh]">
        <div className="flex flex-col gap-4 items-center justify-center">
          <p className={`text-3xl font-bold ${poppins.className}`}>

          The best URL shortner
          </p>
          <p className="px-50 text-center">
            We are the most straghtforward URL shortner. Unlike other URL shortners, we don't ask you to create an account. Just paste your long URL and get a short one in seconds!
          </p>
          <div className='flex gap-4 text-white'>
            <Link href="/shorten"><button className="bg-purple-500 rounded-lg p-2 py-1 font-medium text">Try Now</button></Link>
            <Link href="/github"><button className="bg-purple-500 rounded-lg p-2 py-1 font-medium text">GitHub</button></Link>
        </div>
        </div>
        <div className="justify-start relative">
          <Image className="mix-blend-darken" src="/vector.jpg" fill="true" alt="URL Shortner Image" />
        </div>
      </section>
    </main>
  );
}
