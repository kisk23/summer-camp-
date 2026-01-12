"use server";
import {z} from "zod";
import type { FormState } from "@/app/components/blocks/Subscribe";
import { subscribeService } from "./services";


const subscribeSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
});



export async function subscribeAction(prevState: FormState,formData: FormData): Promise<FormState> {
    
  const email = formData.get("email");
  const parsedData = subscribeSchema.safeParse({ email });

  if (!parsedData.success) {
    console.dir(parsedData.error.flatten().fieldErrors);
   return{
        ...prevState,
    zodErrors: parsedData.error.flatten().fieldErrors,
    strapiErrors: null, 
   
 
  errorMessage: null,
  successMessage: null,

   }  }

   const response = await subscribeService(email as string);

   if(!response){
    return{
      ...prevState,
      strapiErrors: null,
      zodErrors: null,
      errorMessage: "Ops! Something went wrong. Please try again.",
      successMessage: null,
    }
   }
    if (response?.error) {
      return {
        ...prevState,
        strapiErrors: [response.error.message],
        zodErrors: null,
        errorMessage: null,
        successMessage: null,
      };
    }
    console.log("Subscribe Action Response:", response);
    return {
      ...prevState,
      strapiErrors: null,
      zodErrors: null,
      errorMessage: null,
      successMessage: "Thank you for subscribing!",
    };
}