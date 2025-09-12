import Link from "next/link";
import React from "react";

export default function Header() {
  return (
    <section className="p-4">
      <div className="container mx-auto w-full flex items-center justify-between">
        <div>
          <h1 className="font-bold text-lg tracking-widest">LOGO</h1>
        </div>
        <div>
          <ul className="flex items-center gap-8">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/services">Services</Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
