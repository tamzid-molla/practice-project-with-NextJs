"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  const path = usePathname()
  if(path ==="/dashboard" || path ==="/dashboard/add-product") return
  return (
    <footer className="bg-gray-900 text-white mt-28 py-12">
      <div className="w-11/12 mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Website Name */}
          <div className="flex flex-col items-center md:items-start">
            <div className="text-2xl font-bold">E-Commerce</div>
            <p className="text-gray-400 mt-2">Empowering your digital presence</p>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-lg text-accent font-semibold mb-4">Contact Us</h3>
            <p className="text-gray-400">Shohid Mishru Sarok</p>
            <p className="text-gray-400">Jhenaidah Bangladesh</p>
            <p className="text-gray-400">Email: tamzidmolla.dev@gmail.com</p>
            <p className="text-gray-400">Phone: +8801864959549</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg text-accent font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/allProducts" className="text-gray-400 hover:text-white transition-colors">
                  All Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media Links */}
          <div className="w-full flex justify-end">
            <div>
              <h3 className="text-lg font-semibold text-accent mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                <Link
                  href="https://www.facebook.com/monhara.pakhi.549668"
                  target="_blank"
                  className="text-gray-400 hover:text-white transition-colors">
                  <FaFacebook size={24} />
                </Link>
                <Link
                  href="https://github.com/tamzid-molla"
                  target="_blank"
                  className="text-gray-400 hover:text-white transition-colors">
                  <FaGithub size={24} />
                </Link>
                <Link
                  href="https://www.linkedin.com/in/tamzid-molla-9b5b46371/"
                  target="_blank"
                  className="text-gray-400 hover:text-white transition-colors">
                  <FaLinkedin size={24} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-gray-700 text-center">
          <p className="text-gray-400">&copy; {new Date().getFullYear()} E-Commerce. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
