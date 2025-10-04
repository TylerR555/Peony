import { useState } from "react";
import { Button } from "../components";
import { SCRIPT_ID } from "../constants/data";

const Subscribe = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    const scriptUrl = `https://script.google.com/macros/s/${SCRIPT_ID}/exec`;

    try {
      // Try GET request first
      let response = await fetch(
        `${scriptUrl}?email=${encodeURIComponent(email)}`,
        {
          method: "GET",
          mode: "no-cors",
        }
      );

      // If GET fails (which it likely will due to CORS), try POST
      if (!response.ok) {
        response = await fetch(scriptUrl, {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: `email=${encodeURIComponent(email)}`,
        });
      }

      // Since we're using no-cors, we can't actually check the response
      // We'll assume it worked if there's no error thrown
      setMessage("Thank you for subscribing!");
      setEmail("");
    } catch (error) {
      console.error("Error:", error);
      setMessage("An error occurred. Please try again.");
    }

    setIsSubmitting(false);
  };

  return (
    <section
      id="contact-us"
      className="flex items-center justify-between gap-10 max-container max-lg:flex-col"
    >
      <h3 className="text-4xl leading-[68px] lg:max-w-md font-italiana font-bold">
        Sign Up for
        <span className="text-coral-red"> Updates </span>& Newsletter
      </h3>
      <form onSubmit={handleSubmit} className="lg:max-w-[40%] w-full">
        <div className="flex items-center max-sm:flex-col gap-5 p-2.5 sm:border sm:border-slate-gray rounded-full">
          <input
            type="email"
            placeholder="subscribe@nike.com"
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <div className="flex items-center max-sm:justify-end max-sm:w-full">
            <Button
              label={isSubmitting ? "Submitting..." : "Sign Up"}
              fullWidth
              type="submit"
              disabled={isSubmitting}
            />
          </div>
        </div>
        {message && (
          <p className="mt-2 text-sm text-center text-coral-red">{message}</p>
        )}
      </form>
    </section>
  );
};

export default Subscribe;
