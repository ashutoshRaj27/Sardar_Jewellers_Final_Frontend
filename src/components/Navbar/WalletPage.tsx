// src/components/EmptyWalletPage.tsx

import React from 'react';

// Icon representing the Wallet/Money
const WalletIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1"
    strokeLinecap="round"
    strokeLinejoin="round"
    // Light, neutral color to indicate the empty state
    className="w-28 h-28 sm:w-32 sm:h-32 text-gray-300 fill-gray-100" 
  >
    {/* Wallet outline */}
    <path d="M21 12V7H3v10h9" className="stroke-gray-400" />
    {/* Flap/Detail */}
    <path d="M16 12h4a2 2 0 0 0 0-4h-4z" className="fill-gray-200 stroke-gray-400" />
    {/* Coin/Money symbol (Placeholder for 'empty' funds) */}
    <circle cx="10" cy="14" r="2" className="fill-gray-200 stroke-gray-400" />
  </svg>
);


const WalletPage: React.FC = () => {
  return (
    // Outer container for centering content and setting page background
    <div className="flex items-start justify-center min-h-screen bg-gray-50 pt-16 sm:pt-24 md:pt-32">
      
      {/* The main content box */}
      <div className="flex flex-col items-center max-w-lg p-8 text-center bg-white rounded-lg">
        
        {/* 1. Illustration/Icon */}
        <div className="p-4 flex justify-center mt-[-100px]">
  <img
    src="https://cms-artifacts.artlist.io/content/motion_array/1655305/Digital_Wallet_Illustration_high_resolution_preview_1655305.jpg?Expires=2037542798065&Key-Pair-Id=K2ZDLYDZI2R1DF&Signature=lvRK6k8OHMySkvPmqum5g5MJkFhMcFBdc2ylNdFQxott6XNJaIJUS6QhUnNsluCDCt5U6XkSV93uA9hPPky5JrvrX5aq0T5bajKId1Dezxzws8nthDLTMTu7LmH4DR2o3gm1upi42Vh2UYzfo0EQdQ4ghGzaXgwMZije431X7Pwl3o0idQV5tv38vAp7lPuerRVaMPExvIcq4XZ5zchlGnL9mT0HVKYhafGyhQtLm21lkNT~K8wCZDswfrhbhb5-vNQ4pfjyfiFVIwe1rhU~AGmdpjZll30fRO0acN2KOmi2ySbkDRgGJTuyHSMuSxhR0a2df~CURWkzabXmpuazhQ__"
    alt="Empty Wishlist"
    className="w-72 md:w-96 lg:w-[420px] object-contain "
  />
</div>

        {/* 2. Main Message */}
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-700 mb-4">
          Your Wallet is Empty!
        </h2>

        {/* 3. Sub Text / Explanation */}
        <p className="text-base text-gray-500 mb-8 max-w-md">
          There are currently no funds in your wallet, and no recent transaction history to display.
        </p>

        {/* 4. Call-to-Action Button */}
        <a 
          href="/" // Replace with your actual route for adding funds
          className="
            inline-flex 
            items-center 
            justify-center 
            px-12 py-3 
            text-base font-medium 
            rounded-md 
            text-white 
            bg-[#a5885c] hover:bg-[#8e7552] focus:outline-none 
            focus:ring-2 focus:ring-offset-2 focus:ring-[#a5885c]
            transition duration-150 ease-in-out
          "
        >
          Add Funds to Wallet
        </a>
      </div>
    </div>
  );
};

export default WalletPage;