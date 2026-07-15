"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";
import { config, LogoName } from "@/components/logo";
import { usePending } from "@/components/pending";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useInitials } from "@/hooks/use-initials";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  image: z.url(),
  name: z.string().min(2, "Name must be at least 2 characters"),
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .max(30, "Username must be at most 30 characters")
    .regex(/^[a-zA-Z0-9_.]+$/, "Only letters, numbers, underscores, and dots allowed"),
});

export function OnboardingForm({ className, ...props }: React.ComponentProps<"div">) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { pendingProps, isPending } = usePending({ isPending: isSubmitting });

  const { data: session } = authClient.useSession();
  const user = session?.user;

  const getInitials = useInitials();

  const form = useForm<z.infer<typeof formSchema>>({
    defaultValues: {
      image: "",
      name: "",
      username: "",
    },
    resolver: zodResolver(formSchema),
  });

  useEffect(() => {
    if (user && !isPending) {
      form.reset({
        image: user.image || "",
        name: user.name || "",
        username: user.username || "",
      });
    }
  }, [user, isPending, form]);

  async function onSubmit(data: z.infer<typeof formSchema>) {
    await authClient.updateUser({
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
          toast.success(`Welcome to ${config.name}`);
          router.push("/dashboard");
        },
      },
      image: data.image,
      name: data.name,
      username: data.username,
    });
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FieldGroup>
          <div className="flex flex-col items-center gap-2 text-center">
            <h1 className="font-bold text-xl">Customize your profile</h1>
            <FieldDescription>
              This is how you will appear in <LogoName />
            </FieldDescription>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <Avatar className="col-span-1 size-24">
              <AvatarImage alt={user?.name} src={user?.image ?? undefined} />
              <AvatarFallback>{getInitials(user?.name)}</AvatarFallback>
            </Avatar>
            <Controller
              control={form.control}
              name="image"
              render={({ field, fieldState }) => (
                <Field className="col-span-2" data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Avatar</FieldLabel>
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    disabled={isPending}
                    id={field.name}
                    placeholder="image.png"
                    type="url"
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
          </div>
          <Controller
            control={form.control}
            name="name"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Full Name</FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  disabled={isPending}
                  id={field.name}
                  placeholder="Nima Jafarlou"
                  type="text"
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
          <Controller
            control={form.control}
            name="username"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Username</FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  disabled={isPending}
                  id={field.name}
                  placeholder="_Blank1"
                  type="text"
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
    </div>
  );
}
