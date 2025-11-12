export default function Header() {
  return (
    <header className="w-full bg-gradient-to-r from-sky-500 to-cyan-400 p-4 flex justify-between items-center">
      <div className="flex items-center space-x-2">
        <img src="/isara.png" alt="Logo" height={100} width={70}/>
        <h1 className="text-white font-semibold text-lg"></h1>
      </div>
      <button className="text-white font-medium hover:underline hidden md:block">
        Login
      </button>
    </header>
  );
}
