"use client";

const Home = () => {
  return (
    <section className="grid md:grid-cols-2 gap-8 items-center">
      {/* Left Side (Intro) */}
      <div className="space-y-4">
        <h1 className="text-4xl font-bold">Rizwan Hassan</h1>
        <p className="text-lg text-gray-600">
          Full Stack Developer | Next.js | TypeScript
        </p>
        <p className="text-gray-700">
          I am a passionate developer with a focus on building modern,
          responsive, and scalable web applications. Skilled in React, Next.js,
          and Tailwind CSS, I create user-friendly and efficient solutions.
        </p>

        {/* Quick Info */}
        <div className="space-y-2 text-gray-700">
          <p><strong>Email:</strong> john.doe@example.com</p>
          <p><strong>Phone:</strong> +1 234 567 890</p>
          <p><strong>Location:</strong> San Francisco, USA</p>
        </div>

        {/* Call to Action */}
        <div className="space-x-4 pt-2">
          <a
            href="/about"
            className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
          >
            About Me
          </a>
        </div>
      </div>

      {/* Right Side (Profile Picture) */}
      <div className="flex justify-center">
        <img
          src="3.jpg"
          alt="Profile"
          className="rounded-xl shadow-lg border-4 border-gray-200 w-72 h-72 object-cover"
        />
      </div>
    </section>
  );
};

export default Home;
