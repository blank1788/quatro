"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { IconBrandGithub, IconBrandGoogle } from "@tabler/icons-react";
import Link from "next/link";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";
import { ClientOnly } from "@/components/client-only";
import { usePending } from "@/components/pending";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { LogoIcon } from "@/components/ui/logo";
import { Spinner } from "@/components/ui/spinner";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  email: z.email("Invalid email address."),
});

export function LoginForm({ className, ...props }: React.ComponentProps<"div">) {
  const lastMethod = authClient.getLastUsedLoginMethod();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { pendingProps, isPending } = usePending({ isPending: isSubmitting });

  const form = useForm<z.infer<typeof formSchema>>({
    defaultValues: {
      email: "",
    },
    resolver: zodResolver(formSchema),
  });

  async function onSubmit(data: z.infer<typeof formSchema>) {
    await authClient.signIn.magicLink({
      callbackURL: "/dashboard",
      email: data.email,
      fetchOptions: {
        onError: (ctx) => {
          setIsSubmitting(false);
          toast.error(ctx.error.message ?? "Something went wrong");
        },
        onRequest: () => {
          setIsSubmitting(true);
        },
        onResponse: () => {
          setIsSubmitting(false);
        },
        onSuccess: () => {
          toast.info("Please check your email for the magic link");
        },
      },
      newUserCallbackURL: "/onboarding",
    });
  }

  const signInGoogle = async () => {
    await authClient.signIn.social({
      callbackURL: "/dashboard",
      fetchOptions: {
        onError: (ctx) => {
          toast.error(ctx.error.message ?? "Something went wrong");
        },
      },
      provider: "google",
    });
  };

  const signInGithub = async () => {
    await authClient.signIn.social({
      callbackURL: "/dashboard",
      fetchOptions: {
        onError: (ctx) => {
          toast.error(ctx.error.message ?? "Something went wrong");
        },
      },
      provider: "github",
    });
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FieldGroup>
          <div className="flex flex-col items-center gap-2 text-center">
            <span className="size-14">
              <LogoIcon />
            </span>
            <h1 className="font-bold text-xl">Log in to Quatro</h1>
          </div>
          <Field className="grid gap-4 sm:grid-cols-2">
            <Button onClick={signInGoogle} type="button" variant="outline">
              <IconBrandGoogle />
              Google
              <ClientOnly>{lastMethod === "google" && <Badge className="ml-2">Last</Badge>}</ClientOnly>
            </Button>
            <Button onClick={signInGithub} type="button" variant="outline">
              <IconBrandGithub />
              Github
              <ClientOnly>{lastMethod === "github" && <Badge className="ml-2">Last</Badge>}</ClientOnly>
            </Button>
          </Field>
          <FieldSeparator>Or</FieldSeparator>
          <Controller
            control={form.control}
            name="email"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  disabled={isPending}
                  id={field.name}
                  placeholder="m@example.com"
                  type="email"
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
          <Field>
            <Button type="submit" {...pendingProps}>
              {isPending && <Spinner className="mr-2" />}
              {isPending ? "Continuing..." : "Continue"}
            </Button>
          </Field>
        </FieldGroup>
      </form>
      <FieldDescription className="px-6 text-center">
        By continuing, you acknowledge that you understand and agree to the <Link href="#">Terms of Service</Link> and{" "}
        <Link href="#">Privacy Policy</Link>.
      </FieldDescription>
    </div>
  );
}
