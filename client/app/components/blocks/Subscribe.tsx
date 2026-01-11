
"use client";
import type { SubscribeProps } from "@/types";
import { subscribeAction } from "@/app/data/actions";
import { useActionState } from "react";



export interface FormState  {
  zodErrors?: null | Record<string, string[]>,
  strapiErrors?: null | string[],
  errorMessage?: null | string | undefined,
  successMessage?: null | string | undefined,
};

const INITIAL_STATE: FormState = {
  zodErrors: null,
  strapiErrors: null,
  errorMessage: null,
  successMessage: null,
};
export function Subscribe({
  headline,
  content,
  placeholder,
  buttonText,
}: Readonly<SubscribeProps>) {
  const [formState, formAction, pending] = useActionState(
    subscribeAction,
    INITIAL_STATE
  );
  console.log(formState, "this is our form state coming from useActionState");
  return (
    <section className="newsletter container">
      <div className="newsletter__info">
        <h4>{headline}</h4>
        <p className="copy">{content}</p>
      </div>
      <form className="newsletter__form" action={formAction}>
        <input
          name="email"
          type="text"
          placeholder = {formState?.zodErrors?.email?.[0] || placeholder}
          className={`newsletter__email ${formState?.zodErrors?.email ? "newsletter__email--error" : ""}`}
          disabled={pending}
        
        />
        <button
          type="submit"
          className="newsletter__subscribe btn btn--turquoise btn--medium"
          disabled={pending}
        >
          {pending ? "Loading..." : buttonText}
         
        </button>
      </form>
    </section>
  );

}