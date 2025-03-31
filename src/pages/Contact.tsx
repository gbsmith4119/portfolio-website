"use client";
import React from "react";
import { Label } from "@/components/ui/label";
import { Input, Textarea } from "@/components/ui/form-inputs";
import { cn } from "@/lib/utils";
import { useState } from "react";

export default function Join() {
  return (
    <>
      <section className="item-center flex md:flex-row flex-col h-screen ">
        < div className="md:pt-30 bg-gray-200 px-10 py-5" >
          <h1 className="text-2xl font-bold">
            Contact Me
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            If you have any questions or would like to discuss a project, I would love to hear from you!
          </p>
          Email: <span className="rounded-sm bg-medium/80 px-1">gbsmith4119@gmail.com</span><br />
          Phone: <span className="rounded-sm bg-medium/80 px-1">(864)-714-9229</span><br />
        </div >
        <div className="h-10" />
        <div className="flex items-center justify-center w-full max-w-4xl mx-auto py-10">
          <ContactForm />
        </div>
      </section >
    </>
  );
}

const ContactForm: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = async () => {
    console.log("Form submitted");
    setFormSubmitted(true); // Set the formSubmitted state to true
  };

  return (
    <div className="shadow-input rounded-none h-fit bg-white p-4 md:rounded-2xl md:p-8 text-black">
      {formSubmitted && (
        <div className="mt-4 rounded-md bg-green-100 p-4 text-green-800">
          Form submitted successfully! 🎉
        </div>
      )}
      <form
        name="signup"
        method="POST"
        data-netlify="true"
        data-netlify-honeypot="bot-field"
        className="my-8" onSubmit={handleSubmit}>
        <input type="hidden" name="form-name" value="signup" />
        <div className="mb-4 flex flex-col space-y-2 md:flex-row md:space-y-0 md:space-x-2">
          <LabelInputContainer>
            <Label htmlFor="firstname">First name</Label>
            <Input id="firstname" placeholder="Your" type="text" />
          </LabelInputContainer>
          <LabelInputContainer>
            <Label htmlFor="lastname">Last name</Label>
            <Input id="lastname" placeholder="Name" type="text" />
          </LabelInputContainer>
        </div>
        <LabelInputContainer className="mb-4">
          <Label htmlFor="email">Email Address</Label>
          <Input id="email" placeholder="you@your-co.com" type="email" />
        </LabelInputContainer>
        <LabelInputContainer className="mb-4">
          <Label htmlFor="message">Message</Label>
          <Textarea id="message" placeholder="Your message here..." rows={4} />
        </LabelInputContainer>
        <button
          className="group/btn relative block h-10 w-full rounded-md bg-gradient-to-br from-black to-neutral-600 font-medium text-white shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] "
          type="submit"
        >
          Connect &rarr;
          <BottomGradient />
        </button>
      </form>
    </div>
  );
};

const BottomGradient = () => {
  return (
    <>
      <span className="absolute inset-x-0 -bottom-px block h-px w-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 transition duration-500 group-hover/btn:opacity-100" />
      <span className="absolute inset-x-10 -bottom-px mx-auto block h-px w-1/2 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 blur-sm transition duration-500 group-hover/btn:opacity-100" />
    </>
  );
};

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("flex w-full flex-col space-y-2", className)}>
      {children}
    </div>
  );
};
