
"use client";
import type { SubscribeProps } from "@/types";
import { subscribeAction } from "@/app/data/actions";
import { useActionState } from "react";



export type FormState = {
  zodErrors: Record<string, string[]> | null;
  strapiErrors: string[] | null;
  errorMessage: string | null;
  successMessage: string | null;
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
 const zodErrors = formState?.zodErrors?.email;
 const strapiErrors = formState?.strapiErrors?.[0];
 const errorMessage = strapiErrors||zodErrors?.[0] || formState?.errorMessage;
 const successMessage = formState?.successMessage;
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
          placeholder = {errorMessage  ||successMessage || placeholder}
          className={`newsletter__email ${errorMessage ? "newsletter__email--error" : ""}`}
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