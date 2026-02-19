export default function AboutPage() {
  return (
    <div className="space-y-8">

      {/* Page Title */}
      <div className="bg-white p-6 rounded-xl shadow">
        <p className="text-slate-900 mt-2">
          Learn more about our system, mission, and technology.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-blue-50 p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold text-blue-700">
            Our Mission
          </h2>
          <p className="mt-3 text-gray-600">
            Our mission is to build scalable, secure, and user-friendly 
            dashboard systems that help businesses manage their operations efficiently.
          </p>
        </div>

        <div className="bg-green-50 p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold text-green-700">
            Our Vision
          </h2>
          <p className="mt-3 text-gray-600">
            We aim to create modern web applications using the latest 
            technologies that provide seamless user experience and high performance.
          </p>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold mb-6">Key Features</h2>

        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold text-lg">Secure Authentication</h3>
            <p className="text-gray-500 mt-2 text-sm">
              JWT based login and role-based access control.
            </p>
          </div>

          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold text-lg">Modern UI</h3>
            <p className="text-gray-500 mt-2 text-sm">
              Built with Tailwind CSS for responsive design.
            </p>
          </div>

          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold text-lg">High Performance</h3>
            <p className="text-gray-500 mt-2 text-sm">
              Optimized using Next.js App Router architecture.
            </p>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold mb-6">Our Team</h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-4 border rounded-lg text-center">
            <div className="w-16 h-16 mx-auto bg-gray-300 rounded-full"></div>
            <h3 className="mt-3 font-semibold">Aditya Verma</h3>
            <p className="text-gray-500 text-sm">Full Stack Developer</p>
          </div>

          <div className="p-4 border rounded-lg text-center">
            <div className="w-16 h-16 mx-auto bg-gray-300 rounded-full"></div>
            <h3 className="mt-3 font-semibold">Frontend Team</h3>
            <p className="text-gray-500 text-sm">UI / UX Design</p>
          </div>

          <div className="p-4 border rounded-lg text-center">
            <div className="w-16 h-16 mx-auto bg-gray-300 rounded-full"></div>
            <h3 className="mt-3 font-semibold">Backend Team</h3>
            <p className="text-gray-500 text-sm">API & Database</p>
          </div>
        </div>
      </div>

      {/* Tech Stack */}
      <div className="bg-gray-100 p-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold mb-4">Technology Stack</h2>

        <div className="flex flex-wrap gap-4">
          <span className="bg-black text-white px-4 py-2 rounded-lg">
            Next.js
          </span>
          <span className="bg-blue-600 text-white px-4 py-2 rounded-lg">
            React
          </span>
          <span className="bg-green-600 text-white px-4 py-2 rounded-lg">
            Node.js
          </span>
          <span className="bg-yellow-500 text-white px-4 py-2 rounded-lg">
            MongoDB
          </span>
          <span className="bg-cyan-500 text-white px-4 py-2 rounded-lg">
            Tailwind CSS
          </span>
        </div>
      </div>

    </div>
  );
}
