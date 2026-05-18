import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

interface FooterProps {
  locale?: string;
}

export function Footer({ locale = "en" }: FooterProps) {
  const languages = [
    { code: "en", name: "English (US)" },
    { code: "es", name: "Español (ES)" },
    { code: "fr", name: "Français (FR)" },
    { code: "de", name: "Deutsch (DE)" },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="mt-10 bg-[color:var(--brand-green)] text-white md:mt-14">
      <div className="mx-auto grid max-w-[1520px] grid-cols-2 gap-6 px-3 py-6 sm:gap-8 sm:px-4 sm:py-8 lg:px-6 lg:py-10 xl:grid-cols-6">
        {/* Language & Currency Section */}
        <div className="col-span-2 space-y-4 xl:col-span-1">
          <div className="relative">
            <p className="mb-2 font-semibold">Language</p>
            <button className="flex w-full items-center justify-between rounded-md border border-white/15 bg-white px-3 py-2 text-left text-[13px] text-slate-900 transition hover:border-white/30">
              <span>English (US)</span>
              <ChevronDown className="size-4 text-slate-500" />
            </button>
          </div>
          <div className="relative">
            <p className="mb-2 font-semibold">Currency</p>
            <button className="flex w-full items-center justify-between rounded-md border border-white/15 bg-white px-3 py-2 text-left text-[13px] text-slate-900 transition hover:border-white/30">
              <span>USD - US Dollar ($)</span>
              <ChevronDown className="size-4 text-slate-500" />
            </button>
          </div>
        </div>

        {/* Ways You Can Pay */}
        <div className="col-span-1">
          <p className="mb-3 font-semibold">Ways You Can Pay</p>
          <div className="grid w-full max-w-[170px] grid-cols-3 gap-1">
            <div className="flex h-8 w-14 items-center justify-center rounded-sm bg-white p-1">
              <Image
                src="/assets/images/mastercard.svg"
                alt="Mastercard"
                width={40}
                height={25}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex h-8 w-14 items-center justify-center rounded-sm bg-white p-1">
              <Image
                src="/assets/images/americanexpress_pay.svg"
                alt="American Express"
                width={40}
                height={25}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex h-8 w-14 items-center justify-center rounded-sm bg-white p-1">
              <Image
                src="/assets/images/google_pay.svg"
                alt="Google Pay"
                width={40}
                height={25}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex h-8 w-14 items-center justify-center rounded-sm bg-white p-1">
              <Image
                src="/assets/images/apple_pay.svg"
                alt="Apple Pay"
                width={40}
                height={25}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex h-8 w-14 items-center justify-center rounded-sm bg-white p-1">
              <Image
                src="/assets/images/paypal_pay.svg"
                alt="PayPal"
                width={40}
                height={25}
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* Mobile Download */}
        <div className="col-span-1">
          <p className="mb-3 font-semibold">Mobile</p>
          <div className="space-y-2">
            <a
              href="#"
              className="flex items-center gap-2 rounded-lg border border-white/20 bg-black/30 px-3 py-2 transition hover:border-white/40 hover:bg-black/50"
            >
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
              </svg>
              <div className="flex flex-col items-start">
                <span className="text-[10px] text-white/70">Get it on</span>
                <span className="text-[12px] font-semibold">Google Play</span>
              </div>
            </a>
            <a
              href="#"
              className="flex items-center gap-2 rounded-lg border border-white/20 bg-black/30 px-3 py-2 transition hover:border-white/40 hover:bg-black/50"
            >
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z" />
              </svg>
              <div className="flex flex-col items-start">
                <span className="text-[10px] text-white/70">Download on</span>
                <span className="text-[12px] font-semibold">App Store</span>
              </div>
            </a>
          </div>
        </div>

        {/* Support */}
        <div className="hidden xl:block">
          <p className="mb-3 font-semibold">Support</p>
          <div className="space-y-2 text-xs text-white/80">
            <Link href={`/${locale}/help`} className="block transition hover:text-white">
              Help Centre
            </Link>
            <Link href={`/${locale}/contact`} className="block transition hover:text-white">
              Contact Us
            </Link>
            <Link href="#" className="block transition hover:text-white">
              Live Chat
            </Link>
            <Link href="#" className="block transition hover:text-white">
              Booking Support
            </Link>
            <Link href="#" className="block transition hover:text-white">
              Refund Policy
            </Link>
            <Link href="#" className="block transition hover:text-white">
              FAQ
            </Link>
          </div>
        </div>

        {/* Company */}
        <div className="hidden xl:block">
          <p className="mb-3 font-semibold">Company</p>
          <div className="space-y-2 text-xs text-white/80">
            <Link href={`/${locale}/about`} className="block transition hover:text-white">
              About Us
            </Link>
            <Link href="#" className="block transition hover:text-white">
              Careers
            </Link>
            <Link href="#" className="block transition hover:text-white">
              Partners
            </Link>
            <Link href="#" className="block transition hover:text-white">
              Affiliate Program
            </Link>
            <Link href="#" className="block transition hover:text-white">
              Terms & Conditions
            </Link>
            <Link href="#" className="block transition hover:text-white">
              Privacy Policy
            </Link>
          </div>
        </div>

        {/* Explore */}
        <div className="hidden xl:block">
          <p className="mb-3 font-semibold">Explore</p>
          <div className="space-y-2 text-xs text-white/80">
            <Link href={`/${locale}`} className="block transition hover:text-white">
              Home
            </Link>
            <Link href={`/${locale}/tours`} className="block transition hover:text-white">
              Tours
            </Link>
            <Link href="#" className="block transition hover:text-white">
              Destinations
            </Link>
            <Link href="#" className="block transition hover:text-white">
              Deals
            </Link>
            <Link href={`/${locale}/about`} className="block transition hover:text-white">
              About Us
            </Link>
            <Link href={`/${locale}/contact`} className="block transition hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-[1520px] px-3 py-4 sm:px-4 lg:px-6">
          <div className="flex flex-col gap-4 text-sm text-white/80 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
              <p>&copy; {currentYear} TravioAfrica. All rights reserved.</p>
              <div className="flex items-center gap-3">
                <a href="#" className="transition hover:opacity-80">
                  <Image
                    src="/assets/images/instagram.svg"
                    alt="Instagram"
                    width={20}
                    height={20}
                    className="h-5 w-5 object-contain"
                  />
                </a>
                <a href="#" className="transition hover:opacity-80">
                  <Image
                    src="/assets/images/facebook.svg"
                    alt="Facebook"
                    width={20}
                    height={20}
                    className="h-5 w-5 object-contain"
                  />
                </a>
                <a href="#" className="transition hover:opacity-80">
                  <Image
                    src="/assets/images/tiktok.svg"
                    alt="TikTok"
                    width={20}
                    height={20}
                    className="h-5 w-5 object-contain"
                  />
                </a>
                <a href="#" className="transition hover:opacity-80">
                  <Image
                    src="/assets/images/utube.svg"
                    alt="YouTube"
                    width={20}
                    height={20}
                    className="h-5 w-5 object-contain"
                  />
                </a>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs">
              <Link href="#" className="transition hover:text-white">
                Terms & Conditions
              </Link>
              <span>|</span>
              <Link href="#" className="transition hover:text-white">
                Privacy Policy
              </Link>
              <span>|</span>
              <Link href="#" className="transition hover:text-white">
                Refund Policy
              </Link>
              <span>|</span>
              <Link href="#" className="transition hover:text-white">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
