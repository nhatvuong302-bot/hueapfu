import { useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Info, Loader2, Plus, Send, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { TEAM_MAX, registrationSchema, type RegistrationInput } from "@/lib/competition";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading } from "./Reveal";

const inputCls =
  "w-full rounded-xl border border-input bg-deep/70 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition focus:border-cyan focus:ring-2 focus:ring-cyan/25";

function Field({
  label,
  error,
  children,
  className,
}: {
  label: string;
  error?: string | undefined;
  children: React.ReactNode;
  className?: string | undefined;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-2 block text-sm font-medium">
        {label} <span className="text-cyan">*</span>
      </span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-destructive">{error}</span>}
    </label>
  );
}

export function RegisterForm() {
  const [done, setDone] = useState<string | null>(null);
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegistrationInput>({
    resolver: zodResolver(registrationSchema),
    defaultValues: { members: [{ name: "" }] },
  });
  const { fields, append, remove } = useFieldArray({ control, name: "members" });

  const onSubmit = async (data: RegistrationInput) => {
    // TODO: kết nối backend (Lovable Cloud / Google Sheets) tại đây.
    await new Promise((r) => setTimeout(r, 700));
    setDone(data.teamName);
    toast.success("Đã ghi nhận thông tin đăng ký (bản demo)");
    reset({ members: [{ name: "" }] });
  };

  const memberErr = errors.members?.root?.message ?? errors.members?.message;

  return (
    <section id="dang-ky" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-32 top-1/4 h-[420px] w-[420px] rounded-full bg-cyan/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-violet/15 blur-[120px]" />
      <div className="relative mx-auto max-w-5xl px-5 py-24 md:px-8 md:py-32">
        <SectionHeading
          eyebrow="Đăng ký tham gia"
          title={
            <>
              Sẵn sàng bước qua <span className="text-gradient">cánh cổng số?</span>
            </>
          }
          description="Điền thông tin đội thi bên dưới. Thời hạn đăng ký [Sẽ được BTC công bố sớm]."
        />

        <Reveal>
          <div className="rounded-3xl bg-brand p-px shadow-glow-strong">
            <div className="rounded-[calc(1.5rem-1px)] bg-card/95 p-6 backdrop-blur-xl md:p-10">
              <div className="mb-8 flex gap-3 rounded-xl border border-cyan/30 bg-deep/60 p-4 text-sm text-muted-foreground">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                <p>
                  Đây là giao diện đăng ký phiên bản 1.0, sẵn sàng kết nối hệ thống lưu trữ (Lovable Cloud, Google
                  Sheets…). Hiện tại dữ liệu <strong className="text-foreground">chưa được gửi đi</strong>.
                </p>
              </div>

              {done ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto h-14 w-14 text-cyan" />
                  <h3 className="mt-5 text-2xl font-bold">Cảm ơn đội “{done}”!</h3>
                  <p className="mx-auto mt-3 max-w-md text-muted-foreground">
                    Thông tin đã hợp lệ. Khi hệ thống được kết nối, BTC sẽ liên hệ qua email đội trưởng.
                  </p>
                  <button
                    type="button"
                    onClick={() => setDone(null)}
                    className="mt-8 rounded-full border border-cyan/40 px-6 py-2.5 text-sm font-semibold hover:border-cyan hover:text-cyan"
                  >
                    Đăng ký đội khác
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 md:grid-cols-2">
                  <Field label="Tên đội thi" error={errors.teamName?.message}>
                    <input className={inputCls} placeholder="VD: Frontier Builders" {...register("teamName")} />
                  </Field>
                  <Field label="Họ tên đội trưởng" error={errors.leaderName?.message}>
                    <input className={inputCls} placeholder="Nguyễn Văn A" {...register("leaderName")} />
                  </Field>
                  <Field label="Email" error={errors.email?.message}>
                    <input type="email" className={inputCls} placeholder="email@example.com" {...register("email")} />
                  </Field>
                  <Field label="Số điện thoại" error={errors.phone?.message}>
                    <input type="tel" className={inputCls} placeholder="09xx xxx xxx" {...register("phone")} />
                  </Field>
                  <Field label="Trường / Lớp" error={errors.school?.message} className="md:col-span-2">
                    <input
                      className={inputCls}
                      placeholder="Trường Đại học Kinh tế, Đại học Huế – Lớp ..."
                      {...register("school")}
                    />
                  </Field>

                  <div className="md:col-span-2">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-medium">
                        Thành viên nhóm <span className="text-cyan">*</span>
                        <span className="ml-2 text-xs font-normal text-muted-foreground">
                          (ngoài đội trưởng, tổng {fields.length + 1}/{TEAM_MAX} người)
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={() => append({ name: "" })}
                        disabled={fields.length >= TEAM_MAX - 1}
                        className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs text-cyan transition hover:border-cyan disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Plus className="h-3.5 w-3.5" /> Thêm
                      </button>
                    </div>
                    <div className="space-y-3">
                      {fields.map((f, i) => (
                        <div key={f.id}>
                          <div className="flex gap-2">
                            <input
                              className={inputCls}
                              placeholder={`Họ tên thành viên ${i + 2}`}
                              {...register(`members.${i}.name` as const)}
                            />
                            <button
                              type="button"
                              onClick={() => remove(i)}
                              disabled={fields.length <= 1}
                              aria-label="Xóa thành viên"
                              className="grid w-12 shrink-0 place-items-center rounded-xl border border-border text-muted-foreground transition hover:border-destructive hover:text-destructive disabled:opacity-30"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          {errors.members?.[i]?.name?.message && (
                            <span className="mt-1.5 block text-xs text-destructive">
                              {errors.members[i]?.name?.message}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                    {memberErr && <span className="mt-1.5 block text-xs text-destructive">{memberErr}</span>}
                  </div>

                  <Field label="Tóm tắt ý tưởng dự án" error={errors.idea?.message} className="md:col-span-2">
                    <textarea
                      rows={5}
                      className={cn(inputCls, "resize-y")}
                      placeholder="Vấn đề bạn muốn giải quyết, giải pháp, cách ứng dụng AI..."
                      {...register("idea")}
                    />
                  </Field>

                  <div className="md:col-span-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-8 py-4 font-display text-base font-semibold text-primary-foreground shadow-glow-strong transition-transform hover:scale-[1.01] disabled:opacity-70"
                    >
                      {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
                      Gửi đăng ký
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
