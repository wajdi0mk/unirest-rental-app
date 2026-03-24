"use client";
import {Home,LogIn,UserPlus} from "lucide-react";
import { Button } from "./ui/button";
import {ThemeToggle} from "./ThemeToggle";

export function Header() {
    return(
    <header className="w-full border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-black">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center space-x-2">
                <Home className="w-6 h-6 text-teal-600" />
                <span className="text-xl font-bold">UniRent</span>
            </div>

                <nav className="hidden md:flex items-center space-x-8">
                    {/* Add your navigation Home Marketplace StudentCommunity links here */}
                    <a href="#" className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">Home</a>
                    <a href="#" className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">Marketplace</a>
                    <a href="#" className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">Student Community</a>
                </nav>

             <div className="flex items-center space-x-3">
                <ThemeToggle />
                <Button variant="ghost" className="flex items-center gap-2">
                    <LogIn className="w-4 h-4" />
                        Login
                </Button>
                <Button className="bg-teal-600 hover:bg-teal-700 text-white flex items-center gap-2">
                    <UserPlus className="w-4 h-4" />
                        Sign Up
                </Button>
             </div>
          </div>

    </header>

    );
}