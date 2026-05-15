export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-200">
        Welcome to My Portfolio
      </h1>
      <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
        Hi, I'm Vijay, a passionate developer specializing in web development
        and design. Explore my projects and skills below!
      </p>
      <div className="mt-6 flex space-x-4">
        <a
          href="#projects"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition"
        >
          Contact Me
        </a>
      </div>
    </div>
  );
}
