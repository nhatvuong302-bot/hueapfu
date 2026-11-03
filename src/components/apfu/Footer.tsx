import { Building2, Cpu, GraduationCap, Mail, MapPin, Phone } from "lucide-react";
import { TBA } from "@/lib/competition";
import { Logo, NAV_ITEMS } from "./Navbar";
import { Reveal } from "./Reveal";

const ORGANIZERS = [
  { icon: Building2, name: "Khoa Hệ thống Thông tin Kinh tế" },
  { icon: Cpu, name: "Câu lạc bộ AI và Công nghệ số" },
  { icon: GraduationCap, name: "Trường Đại học Kinh tế, Đại học Huế" },
];

export function Organizers() {
  return (
    <section id="don-vi" className="relative border-t border-border bg-deep/60">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <Reveal>
          <p className="mb-10 text-center font-display text-xs uppercase tracking-[0.3em] text-cyan">Đơn vị tổ chức</p>
          <div className="grid gap-5 md:grid-cols-3">
            {ORGANIZERS.map((o) => (
              <div key={o.name} className="flex flex-col items-center gap-4 glass rounded-2xl p-8 text-center">
                {/* Khung logo chính thức – thay bằng logo khi BTC cung cấp */}
                <div className="grid h-20 w-20 place-items-center rounded-2xl border border-dashed border-cyan/40 bg-deep text-cyan">
                  <o.icon className="h-8 w-8" />
                </div>
                <span className="font-display font-semibold">{o.name}</span>
                <span className="text-xs text-muted-foreground">[Logo chính thức]</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-deep">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3 md:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            Cuộc thi AI &amp; Công nghệ số dành cho sinh viên. Beyond the Digital Frontier – Vượt qua giới hạn, khám
            phá chân trời số.
          </p>
        </div>
        <div>
          <h4 className="mb-4 font-display text-sm uppercase tracking-widest text-cyan">Điều hướng</h4>
          <ul className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
            {NAV_ITEMS.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="hover:text-cyan">
                  {n.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#dang-ky" className="hover:text-cyan">
                Đăng ký
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-display text-sm uppercase tracking-widest text-cyan">Liên hệ</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-3">
              <Mail className="h-4 w-4 shrink-0 text-cyan" /> Email: {TBA}
            </li>
            <li className="flex gap-3">
              <Phone className="h-4 w-4 shrink-0 text-cyan" /> Hotline: {TBA}
            </li>
            <li className="flex gap-3">
              <MapPin className="h-4 w-4 shrink-0 text-cyan" /> Địa điểm: {TBA}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © HUE APFU · Trường Đại học Kinh tế, Đại học Huế
      </div>
    </footer>
  );
}
