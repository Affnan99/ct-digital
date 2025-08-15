import React from "react";

export default function Footer() {
  return (
    <footer className="bg-blue-800 text-white px-20 py-10">
      <div className="flex flex-col md:flex-row justify-between gap-8">
        <div>
          <h1 className="text-2xl font-bold">ct digital</h1>
          <p className="text-gray-300 mt-2 max-w-xs">
            We deliver high-quality digital solutions that grow your business.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-2">Our Technologies</h4>
          <ul className="space-y-1">
            <li>React</li>
            <li>Node.js</li>
            <li>Bootstrap</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-2">Our Services</h4>
          <ul className="space-y-1">
            <li>Web Development</li>
            <li>Mobile App Development</li>
            <li>Digital Strategy</li>
          </ul>
        </div>
      </div>
      <div className="mt-8 text-sm text-gray-400">
        Privacy Policy | Terms & Conditions
      </div>
    </footer>
  );
}
