import { ArrowRight, Sparkles } from "lucide-react";
import { Portal } from "./Portal";

export function Hero() {
  return (
    <section id="trang-chu" className="relative overflow-hidden pt-28 md:pt-32">
      <div className="pointer-events-none absolute inset-0 grid-bg" />
      <div className="pointer-events-none absolute -left-40 top-20 h-[480px] w-[480px] rounded-full bg-electric/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-violet/15 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:pb-28">
        <div className="text-center lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-cyan backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" />
            AI &amp; Digital Technology Competition
          </div>

          <h1 className="font-display text-6xl font-bold leading-[0.95] tracking-tight sm:text-7xl md:text-8xl">
            HUE <span className="text-gradient">APFU</span>
          </h1>

          <p className="mt-6 font-display text-xl font-semibold uppercase tracking-[0.18em] text-foreground sm:text-2xl">
            Beyond the Digital Frontier
          </p>
          <p className="mt-2 text-lg text-cyan sm:text-xl">Vượt qua giới hạn – Khám phá chân trời số</p>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground lg:mx-0 md:text-lg">
            Sân chơi dành cho sinh viên khám phá, sáng tạo và ứng dụng Trí tuệ nhân tạo cùng Công nghệ số để
            giải quyết những vấn đề thực tiễn – từ ý tưởng đến sản phẩm thật.
          </p>

          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#dang-ky"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 font-display font-semibold text-primary-foreground shadow-glow-strong transition-transform hover:scale-[1.03] sm:w-auto"
            >
              Đăng ký tham gia
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#gioi-thieu"
              className="inline-flex w-full items-center justify-center rounded-full border border-cyan/40 bg-card/40 px-7 py-3.5 font-display font-semibold text-foreground backdrop-blur transition-colors hover:border-cyan hover:text-cyan sm:w-auto"
            >
              Khám phá cuộc thi
            </a>
          </div>

          <dl className="mx-auto mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-6 lg:mx-0">
            {[
              ["2–4", "thành viên / đội"],
              ["7'", "thuyết trình"],
              ["5'", "hỏi đáp"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="font-display text-2xl font-bold text-gradient sm:text-3xl">{v}</dt>
                <dd className="mt-1 text-xs text-muted-foreground sm:text-sm">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Portal />
      </div>
    </section>
  );
}
