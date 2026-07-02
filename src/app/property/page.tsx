"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { OccupancyStrategySchema, LoanProductTypeSchema } from "@/lib/schemas/loan";

/**
 * INPUT PLACEHOLDER.
 *
 * A skeleton form wiring react-hook-form + a Zod resolver. It captures a
 * representative subset of fields under the four section headers the full
 * input will use (Borrower / Target Property / Strategy / Loan). The complete
 * field set and the wizard-vs-single-form decision are deferred.
 */
const FormSchema = z.object({
  name: z.string().trim().min(1, "Give this analysis a name").max(160),
  liquidCash: z.number().min(0),
  creditScore: z.number().int().min(300).max(850),
  purchasePrice: z.number().min(0),
  expectedMonthlyRent: z.number().min(0),
  strategy: OccupancyStrategySchema,
  loanProduct: LoanProductTypeSchema,
  interestRate: z.number().min(0).max(100),
});
type FormValues = z.infer<typeof FormSchema>;

export default function PropertyInputPage() {
  const [submitted, setSubmitted] = useState<FormValues | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      name: "",
      liquidCash: 0,
      creditScore: 740,
      purchasePrice: 0,
      expectedMonthlyRent: 0,
      strategy: "owner_occupied",
      loanProduct: "conventional",
      interestRate: 6.5,
    },
  });

  const onSubmit = (values: FormValues) => {
    // Placeholder: no persistence wired here yet. Future work maps these
    // fields into a ScenarioInput and POSTs to /api/scenarios.
    setSubmitted(values);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">New analysis</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Placeholder input form — a representative subset of fields is wired.
        </p>
      </div>

      <Field label="Analysis name" error={errors.name?.message}>
        <Input placeholder="e.g. 123 Main St — duplex" {...register("name")} />
      </Field>

      <Section
        title="Borrower"
        description="Assets, credit, and income used for affordability."
      >
        <Field label="Liquid cash" error={errors.liquidCash?.message}>
          <Input
            type="number"
            step="any"
            {...register("liquidCash", { valueAsNumber: true })}
          />
        </Field>
        <Field label="Credit score" error={errors.creditScore?.message}>
          <Input
            type="number"
            {...register("creditScore", { valueAsNumber: true })}
          />
        </Field>
      </Section>

      <Section
        title="Target property"
        description="Purchase economics and rent assumptions."
      >
        <Field label="Purchase price" error={errors.purchasePrice?.message}>
          <Input
            type="number"
            step="any"
            {...register("purchasePrice", { valueAsNumber: true })}
          />
        </Field>
        <Field
          label="Expected monthly rent"
          error={errors.expectedMonthlyRent?.message}
        >
          <Input
            type="number"
            step="any"
            {...register("expectedMonthlyRent", { valueAsNumber: true })}
          />
        </Field>
      </Section>

      <Section
        title="Strategy"
        description="How the property will be occupied."
      >
        <Field label="Occupancy strategy" error={errors.strategy?.message}>
          <Select {...register("strategy")}>
            <option value="owner_occupied">Owner-occupied</option>
            <option value="buy_and_hold">Buy &amp; hold rental</option>
            <option value="house_hack">House hack</option>
          </Select>
        </Field>
      </Section>

      <Section title="Loan" description="Financing product and terms.">
        <Field label="Loan product" error={errors.loanProduct?.message}>
          <Select {...register("loanProduct")}>
            <option value="conventional">Conventional</option>
            <option value="owner_occupied">Owner-occupied financing</option>
            <option value="heloc">HELOC</option>
            <option value="home_equity_loan">Home equity loan</option>
            <option value="cash_out_refi">Cash-out refinance</option>
          </Select>
        </Field>
        <Field label="Interest rate (%)" error={errors.interestRate?.message}>
          <Input
            type="number"
            step="any"
            {...register("interestRate", { valueAsNumber: true })}
          />
        </Field>
      </Section>

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={isSubmitting}>
          Save (placeholder)
        </Button>
        {submitted && (
          <span className="text-sm text-muted-foreground">
            Captured “{submitted.name}” — persistence not wired yet.
          </span>
        )}
      </div>
    </form>
  );
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4 sm:grid-cols-2">{children}</CardContent>
    </Card>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1.5 text-sm">
      <span className="font-medium">{label}</span>
      {children}
      {error && <span className="block text-xs text-destructive">{error}</span>}
    </label>
  );
}

function Select(props: React.ComponentProps<"select">) {
  return (
    <select
      className="border-input h-8 w-full rounded-lg border bg-transparent px-2.5 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
      {...props}
    />
  );
}
