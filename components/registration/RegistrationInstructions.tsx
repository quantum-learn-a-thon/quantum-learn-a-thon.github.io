
import { ExternalLink, CreditCard, ReceiptText } from "lucide-react";

export default function RegistrationInstructions() {
  return (
    <section className="instructions">
      <div className="section-heading">
        <span className="eyebrow">BEFORE YOU REGISTER</span>
        <h2>Registration Instructions</h2>
        <p>
          Complete your Eventshub registration before submitting
          your team details through the form below.
        </p>
      </div>

      <div className="instruction-list">
        <div className="instruction-item">
          <span className="instruction-icon">
            <ExternalLink size={20} />
          </span>
          <div>
            <h3>1. Register through Eventshub</h3>
            <p>
              Visit the official VIT Eventshub portal and complete
              your hackathon registration.
            </p>
            <a
              href="https://eventhubcc.vit.ac.in/EventHub/mainDashboard"
              target="_blank"
              rel="noopener noreferrer"
              className="eventhub-link"
            >
              Open Eventshub <ExternalLink size={15} />
            </a>
          </div>
        </div>

        <div className="instruction-item">
          <span className="instruction-icon">
            <ReceiptText size={20} />
          </span>
          <div>
            <h3>2. Save your payment receipt</h3>
            <p>
              Take a screenshot of your successful payment receipt.
              Keep the transaction ID available for the next step.
            </p>
          </div>
        </div>

        <div className="instruction-item">
          <span className="instruction-icon">
            <CreditCard size={20} />
          </span>
          <div>
            <h3>3. Complete the team registration form</h3>
            <p>
              Enter your team details, Eventshub transaction ID
              and upload your payment receipt.
            </p>
          </div>
        </div>
      </div>

      <div className="registration-note">
        Teams may consist of either 3 or 4 members.
        Please ensure all team details are accurate before submission.
      </div>
    </section>
  );
}
