export default function Footer() {
  return (
    <footer className="py-6 border-t border-white/5 text-center">
      <p className="font-mono text-xs text-slate-500">
        Designed & Built by{" "}
        <span className="text-teal-400">Muhammed Muslih K</span> ·{" "}
        {new Date().getFullYear()}
      </p>
    </footer>
  );
}
