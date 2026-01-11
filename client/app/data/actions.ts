"use server";
import {z} from "zod";
import type { FormState } from "@/app/components/blocks/Subscribe";


const subscribeSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
});


const BASE_URL = process.env.PUBLIC_API_URL ?? "http://localhost:1337";

export async function subscribeService(email: string) {
  const url = new URL("/api/newsletter-signups", BASE_URL);

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: {
          email,
        },
      }),
    });

    return response.json();
  } catch (error) {
    console.error("Subscribe Service Error:", error);
  }
}


export async function subscribeAction(prevState: FormState|undefined,formData: FormData) {
    
console.log("Subscribe action triggered"+ formData);


  const email = formData.get("email");
  const parsedData = subscribeSchema.safeParse({ email });

  if (!parsedData.success) {
    console.dir(parsedData.error.flatten().fieldErrors);
   return{
        ...prevState,
    zodErrors: parsedData.error.flatten().fieldErrors,
    strapiErrors: null
   }  }

  console.log(email, "Our email input from form");
}