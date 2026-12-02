"use client";

import { Mail, Globe, ArrowUpRight } from "lucide-react";
import { navigation, socialLinks } from "@/data/website";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#0B1220] text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_0.7fr_0.9fr]">
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <Image
                src="/sayeedul-islam-talukder-logo.png"
                alt="Logo"
                width={40}
                height={40}
              />
              <div>
                <p className="font-bold tracking-wide">
                  SAYEEDUL ISLAM TALUKDER
                </p>
                <p className="mt-1 text-[10px] tracking-[0.2em] text-green-400">
                  DIGITAL GROWTH
                </p>
              </div>
            </a>

            <p className="mt-6 max-w-sm text-sm leading-7 text-slate-400">
              Building brands, driving growth, and creating meaningful digital
              experiences for ambitious businesses.
            </p>

            <div className="mt-7 flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="rounded-full border border-slate-700 p-3 text-slate-300 transition hover:border-green-500 hover:bg-green-800 hover:text-white"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold">Explore</h3>
            <ul className="mt-6 space-y-4">
              {navigation.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-slate-400 transition hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold">Get in Touch</h3>

            <div className="mt-6 space-y-5">
              <a
                href="mailto:hello@sayeedulislam.com"
                className="flex items-center gap-3 text-sm text-slate-400 hover:text-white"
              >
                <Mail size={17} className="text-green-400" />
                hello@sayeedulislam.com
              </a>

              <div className="flex items-center gap-3 text-sm text-slate-400">
                <Globe size={17} className="text-green-400" />
                Available for global projects
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-green-400 hover:text-green-300"
              >
                Start a conversation <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-slate-800 pt-7 text-xs text-slate-500 sm:flex-row">
          <p>
            © 2026 Sayeedul Islam Talukder. All rights reserved.
            {/* {new Date().getFullYear()} */}
          </p>
          <p>Building Brands. Driving Growth. Creating Impact.</p>
        </div>
      </div>
    </footer>
  );
}
