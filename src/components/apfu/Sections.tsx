import {
  Brain,
  Clock,
  FileText,
  Flag,
  Lightbulb,
  Link2,
  MessagesSquare,
  Mic,
  Puzzle,
  Rocket,
  ScrollText,
  Trophy,
  Users,
  Video,
  Wand2,
  Workflow,
  Zap,
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PITCH_MINUTES, QA_MINUTES, ROUND2_CRITERIA, ROUND2_TOTAL, TBA, TEAM_MAX, TEAM_MIN } from "@/lib/competition";
import { Reveal, SectionHeading } from "./Reveal";

const wrap = "relative mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32";

/* ---------------- C. Giới thiệu ---------------- */
const VALUES = [
  { icon: Lightbulb, title: "Đổi mới sáng tạo", text: "Dám nghĩ khác, dám thử nghiệm những hướng tiếp cận mới." },
  { icon: Puzzle, title: "Tư duy giải quyết vấn đề", text: "Bắt đầu từ vấn đề thực tiễn, đi đến giải pháp có giá trị." },
  { icon: Brain, title: "Ứng dụng trí tuệ nhân tạo", text: "Khai thác AI như một công cụ tư duy và kiến tạo sản phẩm." },
  { icon: Rocket, title: "Phát triển sản phẩm thực tế", text: "Biến ý tưởng thành bản demo có thể trải nghiệm ngay." },
  { icon: Workflow, title: "Tinh thần chuyển đổi số", text: "Góp phần đưa công nghệ số vào học tập, đời sống và kinh tế." },
];

export function About() {
  return (
    <section id="gioi-thieu" className="relative">
      <div className={wrap}>
        <SectionHeading
          eyebrow="Giới thiệu"
          title={
            <>
              Cánh cổng mở ra <span className="text-gradient">vũ trụ số</span> của sinh viên
            </>
          }
          description="HUE APFU là sân chơi dành cho sinh viên khám phá, sáng tạo và ứng dụng AI cùng công nghệ số để giải quyết các vấn đề thực tiễn. Cuộc thi đặc biệt hướng đến sinh viên năm nhất đến năm ba – những người sẵn sàng bước qua giới hạn của chính mình."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 80}>
              <div className="group h-full glass rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/50 hover:shadow-glow">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl border border-cyan/30 bg-deep text-cyan transition-colors group-hover:bg-cyan group-hover:text-primary-foreground">
                  <v.icon className="apfu-icon h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- D. Thể thức ---------------- */
const FORMAT = [
  { icon: Users, value: `${TEAM_MIN}–${TEAM_MAX}`, unit: "người / đội", label: "Số lượng thành viên" },
  { icon: Mic, value: `${PITCH_MINUTES}`, unit: "phút", label: "Thuyết trình sản phẩm" },
  { icon: MessagesSquare, value: `${QA_MINUTES}`, unit: "phút", label: "Hỏi đáp & phản biện" },
];

/** Editable round list — organizers update content here. */
const ROUNDS = [
  { name: "Vòng 1", title: "Vòng sơ loại", detail: `Nội dung vòng thi ${TBA}` },
  { name: "Vòng 2", title: "Vòng bán kết", detail: `Thuyết trình ${PITCH_MINUTES} phút + hỏi đáp ${QA_MINUTES} phút. Chấm theo thang 100 điểm.` },
  { name: "Chung kết", title: "Vòng chung kết", detail: `Nội dung vòng thi ${TBA}` },
];

export function Format() {
  return (
    <section id="the-thuc" className="relative bg-deep/60">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-50" />
      <div className={wrap}>
        <SectionHeading
          eyebrow="Thể thức cuộc thi"
          title={
            <>
              Gọn gàng, rõ ràng, <span className="text-gradient">tập trung vào sản phẩm</span>
            </>
          }
        />
        <div className="grid gap-5 md:grid-cols-3">
          {FORMAT.map((f, i) => (
            <Reveal key={f.label} delay={i * 100}>
              <div className="relative overflow-hidden glass rounded-3xl p-8 text-center">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan/10 blur-2xl" />
                <f.icon className="apfu-icon mx-auto h-8 w-8 text-cyan" />
                <div className="mt-5 font-display text-6xl font-bold text-gradient">{f.value}</div>
                <div className="mt-1 text-sm uppercase tracking-[0.2em] text-muted-foreground">{f.unit}</div>
                <div className="mt-4 text-lg font-semibold">{f.label}</div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14">
          <h3 className="mb-6 text-center text-xl font-semibold text-muted-foreground">Các vòng thi</h3>
          <div className="grid gap-5 md:grid-cols-3">
            {ROUNDS.map((r, i) => (
              <div key={r.name} className="relative rounded-2xl border border-border bg-card/60 p-6">
                <div className="mb-3 flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand font-display text-sm font-bold text-primary-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-cyan">{r.name}</div>
                    <div className="font-display font-semibold">{r.title}</div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{r.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- E. Thể lệ ---------------- */
const SUBMISSION = [
  { icon: FileText, label: "Báo cáo dự án" },
  { icon: Link2, label: "Đường dẫn trải nghiệm / bản demo" },
  { icon: Video, label: "Video giới thiệu hoặc trình diễn" },
  { icon: ScrollText, label: "Lịch sử câu lệnh AI (Prompt History)" },
];

export function Rules() {
  return (
    <section id="the-le" className="relative">
      <div className={wrap}>
        <SectionHeading
          eyebrow="Thể lệ tham gia"
          title={
            <>
              Những điều cần biết <span className="text-gradient">trước khi xuất phát</span>
            </>
          }
        />
        <div className="grid gap-5 lg:grid-cols-3">
          <Reveal>
            <div className="h-full glass rounded-3xl p-8">
              <Users className="apfu-icon h-9 w-9 text-cyan" />
              <h3 className="mt-5 text-xl font-semibold">Đội thi</h3>
              <p className="mt-3 text-muted-foreground">
                Mỗi đội có từ <strong className="text-foreground">{TEAM_MIN}–{TEAM_MAX} thành viên</strong>. Đối tượng
                là sinh viên, đặc biệt hướng đến sinh viên năm nhất đến năm ba.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="h-full glass rounded-3xl p-8">
              <Wand2 className="apfu-icon h-9 w-9 text-cyan" />
              <h3 className="mt-5 text-xl font-semibold">Công cụ AI</h3>
              <p className="mt-3 text-muted-foreground">
                Thí sinh được <strong className="text-foreground">tự do lựa chọn công cụ AI</strong>. Ưu tiên sử dụng
                các phiên bản miễn phí.
              </p>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="h-full rounded-3xl border border-cyan/40 bg-card/70 p-8 shadow-glow">
              <FileText className="apfu-icon h-9 w-9 text-cyan" />
              <h3 className="mt-5 text-xl font-semibold">Hồ sơ dự thi</h3>
              <ul className="mt-4 space-y-3">
                {SUBMISSION.map((s) => (
                  <li key={s.label} className="flex items-center gap-3 text-sm">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-deep text-cyan">
                      <s.icon className="h-4 w-4" />
                    </span>
                    {s.label}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- F. Tiêu chí ---------------- */
export function Criteria() {
  return (
    <section id="tieu-chi" className="relative bg-deep/60">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-electric/10 blur-[120px]" />
      <div className={wrap}>
        <SectionHeading
          eyebrow="Tiêu chí đánh giá · Vòng 2"
          title={
            <>
              Thang điểm <span className="text-gradient">{ROUND2_TOTAL} điểm</span>
            </>
          }
          description="Tiêu chí dưới đây áp dụng cho Vòng 2. Tiêu chí các vòng khác sẽ được BTC công bố sau."
        />
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <div className="relative grid h-full place-items-center glass rounded-3xl p-10">
              <div className="relative grid h-56 w-56 place-items-center rounded-full">
                <svg viewBox="0 0 200 200" className="apfu-score-ring absolute inset-0 -rotate-90">
                  {(() => {
                    const r = 88;
                    const c = 2 * Math.PI * r;
                    let acc = 0;
                    const colors = ["var(--cyan)", "var(--electric)", "var(--violet)", "var(--chart-4)", "var(--chart-5)", "var(--foreground)"];
                    return ROUND2_CRITERIA.map((k, i) => {
                      const len = (k.points / ROUND2_TOTAL) * c;
                      const el = (
                        <circle
                          key={k.key}
                          cx="100"
                          cy="100"
                          r={r}
                          fill="none"
                          stroke={colors[i]}
                          strokeWidth="14"
                          strokeDasharray={`${len - 3} ${c - len + 3}`}
                          strokeDashoffset={-acc}
                        />
                      );
                      acc += len;
                      return el;
                    });
                  })()}
                </svg>
                <div className="text-center">
                  <div className="font-display text-6xl font-bold text-gradient">{ROUND2_TOTAL}</div>
                  <div className="text-sm uppercase tracking-[0.2em] text-muted-foreground">điểm</div>
                </div>
              </div>
              <p className="mt-6 text-center text-sm text-muted-foreground">Tổng điểm tối đa Vòng 2</p>
            </div>
          </Reveal>

          <div className="space-y-4">
            {ROUND2_CRITERIA.map((k, i) => (
              <Reveal key={k.key} delay={i * 70}>
                <div className="rounded-2xl border border-border bg-card/60 p-5 transition-colors hover:border-cyan/40">
                  <div className="mb-3 flex items-baseline justify-between gap-4">
                    <span className="font-medium">{k.label}</span>
                    <span className="shrink-0 font-display text-2xl font-bold text-cyan">
                      {k.points}
                      <span className="ml-1 text-xs font-normal text-muted-foreground">điểm</span>
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-deep">
                    <div
                      className="apfu-score-bar h-full rounded-full bg-brand shadow-glow"
                      style={{ width: `${(k.points / 25) * 100}%` }}
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- G. Lộ trình ---------------- */
const TIMELINE = [
  { icon: Flag, title: "Mở đăng ký" },
  { icon: Clock, title: "Đóng đăng ký" },
  { icon: Zap, title: "Các vòng thi" },
  { icon: Rocket, title: "Vòng chung kết" },
  { icon: Trophy, title: "Trao giải" },
];

export function Timeline() {
  return (
    <section id="lo-trinh" className="relative">
      <div className={wrap}>
        <SectionHeading
          eyebrow="Lộ trình cuộc thi"
          title={
            <>
              Hành trình <span className="text-gradient">vượt qua giới hạn</span>
            </>
          }
        />
        <div className="relative">
          <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-cyan via-electric to-violet md:left-0 md:top-7 md:h-px md:w-full md:bg-gradient-to-r" />
          <ol className="grid gap-8 md:grid-cols-5 md:gap-5">
            {TIMELINE.map((t, i) => (
              <Reveal key={t.title} delay={i * 90}>
                <li className="relative flex gap-5 pl-0 md:flex-col md:items-center md:text-center">
                  <span className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-cyan/60 bg-deep text-cyan shadow-glow md:h-14 md:w-14">
                    <t.icon className="apfu-icon h-5 w-5" />
                  </span>
                  <div className="md:mt-4">
                    <div className="text-xs uppercase tracking-widest text-cyan">Mốc {String(i + 1).padStart(2, "0")}</div>
                    <div className="mt-1 font-display text-lg font-semibold">{t.title}</div>
                    <div className="mt-1 text-sm text-muted-foreground">{TBA}</div>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------------- H. FAQ ---------------- */
const FAQS = [
  {
    q: "Ai có thể tham gia HUE APFU?",
    a: "Cuộc thi dành cho sinh viên, đặc biệt hướng đến sinh viên năm nhất đến năm ba.",
  },
  {
    q: "Mỗi đội thi gồm bao nhiêu thành viên?",
    a: `Mỗi đội gồm từ ${TEAM_MIN} đến ${TEAM_MAX} thành viên.`,
  },
  {
    q: "Tôi không biết lập trình có tham gia được không?",
    a: "Thông tin chính thức về yêu cầu kỹ năng lập trình " + TBA + ". Với sự hỗ trợ của các công cụ AI, sản phẩm có thể được xây dựng theo nhiều cách khác nhau – điều quan trọng là vấn đề bạn giải quyết và cách bạn ứng dụng AI.",
  },
  {
    q: "Được sử dụng công cụ AI nào?",
    a: "Thí sinh được tự do lựa chọn công cụ AI, ưu tiên sử dụng các phiên bản miễn phí.",
  },
  {
    q: "Hồ sơ dự thi gồm những gì?",
    a: "Báo cáo dự án, đường dẫn trải nghiệm sản phẩm hoặc bản demo, video giới thiệu hoặc trình diễn sản phẩm, và lịch sử câu lệnh đã sử dụng với AI (Prompt History).",
  },
  {
    q: "Thời gian thuyết trình là bao lâu?",
    a: `Mỗi đội có ${PITCH_MINUTES} phút thuyết trình sản phẩm và ${QA_MINUTES} phút hỏi đáp, phản biện.`,
  },
];

export function Faq() {
  return (
    <section id="faq" className="relative bg-deep/60">
      <div className={`${wrap} max-w-4xl`}>
        <SectionHeading
          eyebrow="Câu hỏi thường gặp"
          title={
            <>
              Bạn hỏi, <span className="text-gradient">BTC trả lời</span>
            </>
          }
        />
        <Reveal>
          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`q${i}`}
                className="rounded-2xl border border-border bg-card/60 px-6 data-[state=open]:border-cyan/50 data-[state=open]:shadow-glow"
              >
                <AccordionTrigger className="py-5 text-left font-display text-base font-semibold hover:no-underline md:text-lg [&>svg]:text-cyan">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
