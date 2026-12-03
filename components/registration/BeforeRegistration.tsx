
import { ExternalLink, ReceiptText, Users } from "lucide-react";
import { asset } from "@/lib/asset";

export default function BeforeRegistration() {
  return (
    <section className="instructions">
      <div className="section-heading">
        <h2>Before Registration</h2>
        <p>
          Please complete the following steps before submitting
          your team registration form.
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
              All participants must first register for the hackathon
              through the official VIT Eventshub portal.
            </p>
            <a
              href="https://eventhubcc.vit.ac.in/EventHub/mainDashboard"
              target="_blank"
              rel="noopener noreferrer"
              className="eventhub-link"
            >
              Open Eventshub <ExternalLink size={15} />
            </a>
            <figure className="eventhub-ref">
              <figcaption>Look for this event card on the portal:</figcaption>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset("/images/event/eventshub-card.png")}
                alt="Quantum Learn A Thon event card on VIT Eventshub: VITian/Non-VITian, 2026-12-14, Any Lab @AB3 Block, ₹100"
                width={413}
                height={279}
                loading="lazy"
              />
            </figure>
          </div>
        </div>

        <div className="instruction-item">
          <span className="instruction-icon">
            <ReceiptText size={20} />
          </span>
          <div>
            <h3>2. Save your payment receipt</h3>
            <p>
              After completing your Eventshub payment, take a
              screenshot of the successful payment receipt.
              Make sure the transaction ID is clearly visible.
            </p>
          </div>
        </div>

        <div className="instruction-item">
          <span className="instruction-icon">
            <Users size={20} />
          </span>
          <div>
            <h3>3. Keep all team members' receipts ready</h3>
            <p>
              Every team member must upload their own Eventshub
              payment receipt while completing the registration form.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
