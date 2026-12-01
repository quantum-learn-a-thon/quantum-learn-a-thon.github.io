
import BeforeRegistration from "@/components/registration/BeforeRegistration";
import TeamRegistrationForm from "@/components/registration/TeamRegistrationForm";

export default function RegistrationPage() {
  return (
    <main className="registration-page">
      <BeforeRegistration />
      <div className="section-divider" />
      <TeamRegistrationForm />
    </main>
  );
}
