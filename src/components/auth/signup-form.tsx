"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Lottie from "lottie-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { signupSchema, type SignupFormValues } from "@/lib/validations/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import errorAnimation from "../../../public/animations/error.json";
import loadingAnimation from "../../../public/animations/loading.json";
import successAnimation from "../../../public/animations/success.json";
import { loginWithGitHub, loginWithGoogle, signup } from "./actions";

export function SignupForm() {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState<string>("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupFormValues) => {
    setStatus("loading");
    setMessage("");
    try {
      const result = await signup(data);
      if (result?.error) {
        setStatus("error");
        setMessage(result.error);
        setTimeout(() => setStatus("idle"), 2000);
      } else if (result?.success) {
        setStatus("success");
        setMessage(
          result.message ?? "Check your email to confirm your account"
        );
      }
    } catch {
      setStatus("error");
      setMessage("An unexpected error occurred");
      setTimeout(() => setStatus("idle"), 2000);
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 py-6">
        <div className="h-24 w-24">
          <Lottie animationData={successAnimation} loop={false} />
        </div>
        <div className="text-center">
          <p className="font-medium text-[var(--color-foreground)]">
            Account created!
          </p>
          <p className="text-sm text-[var(--color-muted-foreground)] mt-1">
            {message}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {/* OAuth Buttons */}
      <div className="flex flex-col gap-3">
        <form action={loginWithGitHub}>
          <Button type="submit" variant="outline" className="w-full gap-3">
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
            Continue with GitHub
          </Button>
        </form>
        <form action={loginWithGoogle}>
          <Button type="submit" variant="outline" className="w-full gap-3">
            <svg viewBox="0 0 24 24" className="h-4 w-4">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            Continue with Google
          </Button>
        </form>
      </div>

      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-[var(--color-border)]" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-[var(--color-card)] px-2 text-[var(--color-muted-foreground)]">
            Or continue with email
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-xs text-[var(--color-destructive)]">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            {...register("password")}
          />
          {errors.password && (
            <p className="text-xs text-[var(--color-destructive)]">
              {errors.password.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="confirmPassword">Confirm Password</Label>
          <Input
            id="confirmPassword"
            type="password"
            placeholder="••••••••"
            {...register("confirmPassword")}
          />
          {errors.confirmPassword && (
            <p className="text-xs text-[var(--color-destructive)]">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {message && status === "error" && (
          <div className="flex items-center gap-2 rounded-xl border border-[var(--color-destructive)]/30 bg-[var(--color-destructive)]/10 px-3 py-2">
            <div className="h-8 w-8 shrink-0">
              <Lottie animationData={errorAnimation} loop={false} />
            </div>
            <p className="text-xs text-[var(--color-destructive)]">{message}</p>
          </div>
        )}

        <Button
          type="submit"
          className="w-full h-11"
          disabled={status === "loading"}
        >
          {status === "loading" ? (
            <div className="flex items-center gap-2">
              <div className="h-5 w-5">
                <Lottie animationData={loadingAnimation} loop={true} />
              </div>
              Creating account...
            </div>
          ) : (
            "Create account"
          )}
        </Button>
      </form>
    </div>
  );
}
