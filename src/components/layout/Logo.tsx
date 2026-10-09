export default function Logo() {
  return (
    <a href="#home" className="flex items-center gap-3" >
      <div
        className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white font-bold " >
        ZS
      </div>

      <div>
        <p className="font-semibold">
          Zin Thwe Soe
        </p>

        <p className="text-sm text-slate-400">
          Backend Engineer
        </p>
      </div>
    </a>
  );
}