'use client'

import React from 'react'
import Link from 'next/link'
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react'
import { assetPath } from '@/lib/assetPath'

import { FaFacebookF, FaLinkedinIn, FaGithub } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

const Footer: React.FC = () => {
  const currentYear = React.useMemo(() => new Date().getFullYear(), [])
  const socialLinks = [
    {
      icon: FaFacebookF,
      href: 'https://www.facebook.com/people/Freedom-Rising-USA/61586331055577/',
      label: 'Facebook',
    },
    { icon: FaXTwitter, href: 'https://x.com/USFreedomRising', label: 'X (Twitter)' },
    {
      icon: FaLinkedinIn,
      href: 'https://www.linkedin.com/company/freedomrisingusa/',
      label: 'LinkedIn',
    },
    {
      icon: FaGithub,
      href: 'https://github.com/FreeForCharity/freedomrisingusa.org',
      label: 'GitHub',
    },
  ]
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 py-12 px-4 md:px-6 lg:px-8">
        {/* Column 1: About */}
        <div className="space-y-6 px-4 sm:px-0">
          <h3 className="text-[28px] text-white">About Freedom Rising USA</h3>

          <div className="space-y-4">
            <p className="text-[16px] font-[400]" id="lato-font">
              Freedom Rising USA is a 501(c)(3) nonprofit organization dedicated to honoring
              heritage and celebrating service in Centre County, PA. We celebrate and preserve the
              rich traditions of American holidays, honor veterans, and strengthen community bonds
              through vibrant community events.
            </p>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="space-y-6 px-4 sm:px-0">
          <h3 className="text-[28px] text-white">Quick Links</h3>

          <ul className="space-y-2 text-sm" id="lato-font">
            {[
              { name: 'Home', href: '/#hero' },
              { name: 'Mission', href: '/#mission' },
              { name: 'Programs', href: '/#programs' },
              { name: 'Events', href: '/#events' },
              { name: 'Donate', href: '/#donate' },
              { name: 'Volunteer', href: '/#volunteer' },
              { name: 'FAQ', href: '/#faq' },
              { name: 'Team', href: '/#team' },
              {
                name: 'Parade Brief',
                href: '/parade-brief',
              },
              {
                name: 'Fundraising',
                href: '/fundraising',
              },
              {
                name: 'In the News',
                href: '/in-the-news',
              },
            ].map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  className="hover:text-[#F58C23] hover:tracking-widest transition-all text-[16px] font-[500]"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="space-y-3">
            <h4 className="text-[28px] text-white">Policies</h4>
            <ul className="space-y-1 text-sm" id="lato-font">
              {[
                {
                  name: 'Donation Policy',
                  href: '/donation-policy',
                },
                {
                  name: 'Privacy Policy',
                  href: '/privacy-policy',
                },
                {
                  name: 'Cookie Policy',
                  href: '/cookie-policy',
                },
                {
                  name: 'Terms of Service',
                  href: '/terms-of-service',
                },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-[#F58C23] hover:tracking-widest transition-all text-[16px] font-[500]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                {/* Persistent consent re-entry point (withdrawing consent must
                    stay as easy as giving it): reopens the preferences modal
                    the cookie-consent banner registers on window. */}
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => window.openCookiePreferences?.()}
                  className="hover:text-[#F58C23] hover:tracking-widest focus-visible:text-[#F58C23] focus-visible:tracking-widest transition-all text-[16px] font-[500]"
                >
                  Cookie Preferences
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-6">
            <h4 className="text-[28px] text-white">Documentation</h4>
            <ul className="space-y-1 text-sm" id="lato-font">
              <li>
                <a
                  href={assetPath('/Documents/IRS-Letter.pdf')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F58C23] hover:tracking-widest transition-all text-[16px] font-[500] flex items-center gap-2"
                >
                  <ArrowRight className="w-4 h-4 text-orange-500" />
                  IRS 501(c)(3) Status Letter
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Column 3: Contact Us */}
        <div className="space-y-6 px-4 sm:px-0">
          <h3 className="text-[28px] text-white">Contact Us</h3>

          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <Mail className="w-10 h-10 text-orange-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-[500] text-[22px]">E-mail</p>
                <a
                  href="mailto:contact@freedomrisingusa.org"
                  className="font-[500] text-[15px] hover:text-cyan-400 transition-colors break-all"
                  id="aria-font"
                >
                  contact@freedomrisingusa.org
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-10 h-10 text-orange-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-[500] text-[22px]">Call Us</p>
                <a
                  href="tel:5712576411"
                  className="font-[500] text-[16px] hover:text-cyan-400 transition-colors"
                  id="aria-font"
                >
                  (571) 257-6411
                </a>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=1950+Pine+Hall+Rd+Suite+90+State+College+PA+16801"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Address: 1950 Pine Hall Rd Suite 90, State College, PA 16801, open in Google Maps"
              className="flex items-start gap-3 hover:opacity-80 transition-opacity"
            >
              <MapPin className="w-10 h-10 text-orange-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-[500] text-[22px]">Address</p>
                <p className="font-[500] text-[16px]" id="aria-font">
                  1950 Pine Hall Rd Suite 90, State College, PA 16801
                </p>
              </div>
            </a>

            <div className="flex gap-3 pt-4">
              {socialLinks.map(({ icon: Icon, href, label }, index) => (
                <a
                  key={index}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="bg-orange-500 p-2 rounded-full hover:bg-orange-600 transition-colors"
                >
                  <Icon className="w-6 h-6 text-white" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className="mt-12 py-6 px-4 border-t border-gray-800 text-center text-[18px] font-[500] w-full"
        id="aria-font"
      >
        <p>
          © {currentYear} All Rights Reserved by Freedom Rising USA - A 501(c)(3) Non-Profit
          Organization
        </p>
        <p className="mt-2">
          Supported by{' '}
          <a
            href="https://freeforcharity.org"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-orange-500 transition-colors"
          >
            Free For Charity
          </a>
          {' | '}
          <a
            href="https://github.com/FreeForCharity/FFC-EX-freedomrisingusa.org#manage-this-site"
            rel="noopener"
            className="underline hover:text-orange-500 transition-colors"
          >
            Manage this site
          </a>
        </p>
      </div>
    </footer>
  )
}

export default Footer
