import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export const NAV_ITEMS = [
  { id: "trang-chu", label: "Trang chủ" },
  { id: "gioi-thieu", label: "Giới thiệu" },
  { id: "the-thuc", label: "Thể thức" },
  { id: "the-le", label: "Thể lệ" },
  { id: "tieu-chi", label: "Tiêu chí đánh giá" },
  { id: "faq", label: "Câu hỏi thường gặp" },
];

export function Logo() {
  return (
    <a href="#trang-chu" className="group flex items-center gap-2.5" aria-label="HUE APFU – Trang chủ">
      <span className="relative grid h-9 w-9 place-items-center rounded-lg border border-cyan/40 bg-deep">
        <span className="absolute inset-1 rounded-md border border-electric/50 transition-transform duration-500 group-hover:rotate-45" />
        <span className="h-2 w-2 rounded-full bg-cyan shadow-glow" />
      </span>
      <span className="font-display text-lg font-bold tracking-[0.12em]">
        HUE <span className="text-gradient">APFU</span>
      </span>
    </a>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("trang-chu");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV_ITEMS.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open ? "border-b border-border bg-deep/80 backdrop-blur-xl" : "bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8">
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-sm transition-colors hover:text-cyan",
                  active === n.id ? "text-cyan" : "text-muted-foreground",
                )}
              >
                {n.label}
                {active === n.id && (
                  <span className="absolute inset-x-3.5 -bottom-0.5 h-px bg-brand shadow-glow" />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#dang-ky"
            className="hidden rounded-full bg-brand px-5 py-2.5 font-display text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.03] sm:inline-flex"
          >
            Đăng ký tham gia
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-lg border border-border text-foreground lg:hidden"
            aria-label={open ? "Đóng menu" : "Mở menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border px-5 pb-6 pt-2 lg:hidden">
          <ul className="flex flex-col">
            {NAV_ITEMS.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block border-b border-border/60 py-3.5 text-base",
                    active === n.id ? "text-cyan" : "text-foreground",
                  )}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#dang-ky"
            onClick={() => setOpen(false)}
            className="mt-5 flex justify-center rounded-full bg-brand py-3 font-display font-semibold text-primary-foreground shadow-glow"
          >
            Đăng ký tham gia
          </a>
        </div>
      )}
    </header>
  );
}
