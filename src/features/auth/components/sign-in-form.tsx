"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  EyeIcon,
  EyeOffIcon,
  Loader2Icon,
  LockIcon,
  User,
} from "lucide-react";
import { ReactNode, useState, useTransition } from "react";
import { useForm } from "react-hook-form";

import FormRow from "@/components/common/form-row";

import { signInAction } from "../actions/sign-in.action";
import { SignInDTO, signInSchema } from "../schemas/sign-in.schema";

export default function SignInForm({ children }: { children: ReactNode }) {
  const [showPassword, setShowPassword] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [serverError, setServerError] = useState<string | undefined>(undefined);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SignInDTO>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  async function handleSignIn(data: SignInDTO) {
    try {
      await signInAction(data);
      reset();
    } catch (err: unknown) {
      setServerError(
        err instanceof Error ? err.message : "Something went wrong",
      );
    }
  }

  function onSubmit(data: SignInDTO) {
    setServerError(undefined);
    startTransition(() => {
      void handleSignIn(data); // fire-and-forget inside transition
    });
  }

  return (
    <div className="bg-white w-[500px] rounded-2xl shadow-xl border border-gray-100 p-8">
      <form
        onSubmit={(e) => {
          void handleSubmit(onSubmit)(e);
        }}
        className="space-y-6"
      >
        {/* Username */}
        <FormRow
          labelText="User Name"
          errorMsg={errors.username?.message}
          icon={<User />}
        >
          <input
            type="text"
            placeholder="Enter your User ID"
            className="w-full px-5 py-3 rounded border-2 border-indigo-300"
            {...register("username")}
          />
        </FormRow>

        {/* Password */}
        <FormRow
          labelText="Password"
          errorMsg={errors.password?.message || serverError}
          icon={<LockIcon />}
          iconRight={showPassword ? <EyeIcon /> : <EyeOffIcon />}
          onIconRightClick={() => setShowPassword((s) => !s)}
        >
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            className="w-full px-5 py-3 rounded border-2 border-indigo-300"
            {...register("password")}
          />
        </FormRow>

        {children}

        <button
          type="submit"
          disabled={isPending}
          className="w-full flex items-center justify-center gap-3 py-2 bg-brand-800 text-white"
        >
          <span>{isPending ? "Logging In" : "Log In"}</span>
          {isPending ? <Loader2Icon /> : <ArrowRight className="w-5 h-5" />}
        </button>
      </form>
    </div>
  );
}
