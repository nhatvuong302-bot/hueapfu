import { useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useServerFn } from "@tanstack/react-start";
import { AlertCircle, CheckCircle2, Loader2, Plus, Send, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { TEAM_MAX, registrationSchema, type RegistrationInput } from "@/lib/competition";
import { submitRegistration } from "@/lib/registration.functions";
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

type Saved = { teamName: string; savedAt: string; leader: string; email: string; size: number };

export function RegisterForm() {
  const [done, setDone] = useState<Saved | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const submit = useServerFn(submitRegistration);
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
    setSubmitError(null);
    try {
      const res = await submit({ data });
      if (!res.ok) {
        setSubmitError(res.error);
        toast.error(res.error);
        return;
      }
      setDone({
        teamName: res.teamName,
        savedAt: res.savedAt,
        leader: data.leaderName.trim(),
        email: data.email.trim(),
        size: data.members.length + 1,
      });
      toast.success(`Đăng ký thành công! Đội “${res.teamName}” đã được ghi nhận.`);
      reset({ members: [{ name: "" }] });
    } catch {
      const msg = "Có lỗi kết nối. Vui lòng kiểm tra mạng và thử lại.";
      setSubmitError(msg);
      toast.error(msg);
    }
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
              {done ? (
                <div className="py-8 text-center" role="status" aria-live="polite">
                  <CheckCircle2 className="mx-auto h-16 w-16 text-cyan" />
                  <h3 className="mt-5 text-2xl font-bold md:text-3xl">Đăng ký thành công!</h3>
                  <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
                    Thông tin của đội đã được lưu vào danh sách đăng ký của Ban tổ chức.
                  </p>
                  <dl className="mx-auto mt-8 grid max-w-lg gap-3 rounded-2xl border border-cyan/30 bg-deep/60 p-5 text-left text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-muted-foreground">Tên đội thi</dt>
                      <dd className="font-semibold">{done.teamName}</dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Thời gian ghi nhận</dt>
                      <dd className="font-semibold">{done.savedAt}</dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Đội trưởng</dt>
                      <dd className="font-semibold">{done.leader}</dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Số thành viên</dt>
                      <dd className="font-semibold">{done.size} người</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-muted-foreground">Email liên hệ</dt>
                      <dd className="font-semibold break-all">{done.email}</dd>
                    </div>
                  </dl>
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

                  {submitError && (
                    <div className="flex gap-2 rounded-xl border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive md:col-span-2">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {submitError}
                    </div>
                  )}
                  <div className="md:col-span-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-8 py-4 font-display text-base font-semibold text-primary-foreground shadow-glow-strong transition-transform hover:scale-[1.01] disabled:opacity-70"
                    >
                      {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
                      {isSubmitting ? "Đang gửi..." : "Gửi đăng ký"}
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
