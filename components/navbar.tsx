import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
	return (
		<header className="flex items-center px-4 md:px-12 py-2 justify-between fixed top-0 w-full z-50 shadow bg-white">
			<Link href={"/"} className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					stroke="currentColor"
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth="2"
					className="w-10 h-10 text-white p-2 bg-indigo-500 rounded-full"
					viewBox="0 0 24 24"
				>
					<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
				</svg>

				<span className="ml-3 text-xl">Online Store</span>
			</Link>

			<div className="flex items-center space-x-2.5 text-sm">
				<nav className="md:ml-auto flex flex-wrap items-center text-base justify-center">
					<Link href={"/"} className="mr-5 hover:text-gray-900">
						Home page
					</Link>
					<Link href={"/products"} className="mr-5 hover:text-gray-900 ">
						All products
					</Link>
					<Link href={"/contacts"} className="mr-5 hover:text-gray-900 ">
						Contacts
					</Link>
				</nav>
				<Link href={"/shopping-cart"}>
					<button className="button cursor-pointer bg-blue-600 text-white border-transparent hover:border-blue-600 hover:bg-transparent hover:text-black">My bag</button>
				</Link>
			</div>
		</header>
	);
};

export default Navbar;
