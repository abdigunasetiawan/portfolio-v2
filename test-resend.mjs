import { Resend } from "resend";

const resend = new Resend("re_SYM3JR7s_LteVCgZjFQEVFkJkmyE3gQpq");

const { data, error } = await resend.emails.send({
  from: "onboarding@resend.dev",
  to: "abdi01dev@gmail.com",
  subject: "Test Contact Form",
  html: "<p>Test berhasil!</p>",
});

if (error) {
  console.error("Error:", JSON.stringify(error, null, 2));
} else {
  console.log("SUCCESS! Email ID:", data.id);
}
