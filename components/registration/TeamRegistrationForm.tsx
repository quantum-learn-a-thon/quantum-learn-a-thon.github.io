
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { UploadCloud, FileCheck, X, MessageCircle, CheckCircle2 } from "lucide-react";

type Member = {
  name: string;
  phone: string;
  email: string;
  receipt: File | null;
};

// Add the official WhatsApp group invite link here.
const WHATSAPP_INVITE_LINK = "";

const createMember = (): Member => ({
  name: "",
  phone: "",
  email: "",
  receipt: null,
});

export default function TeamRegistrationForm() {
  const [teamName, setTeamName] = useState("");
  const [teamSize, setTeamSize] = useState<3 | 4>(3);
  const [githubLink, setGithubLink] = useState("");

  const [members, setMembers] = useState<Member[]>([
    createMember(),
    createMember(),
    createMember(),
  ]);

  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const [showWhatsAppPopup, setShowWhatsAppPopup] = useState(false);

  const clearError = (field: string) => {
    setErrors((previous) => {
      const updated = { ...previous };
      delete updated[field];
      return updated;
    });
  };

  const handleTeamSizeChange = (size: 3 | 4) => {
    setTeamSize(size);

    setMembers((previous) =>
      size === 3 ? previous.slice(0, 3) : [...previous, createMember()]
    );

    setErrors({});
   
    setShowWhatsAppPopup(false);
  };

  const updateMember = (
    index: number,
    field: keyof Member,
    value: string | File | null
  ) => {
    setMembers((previous) =>
      previous.map((member, i) =>
        i === index ? { ...member, [field]: value } : member
      )
    );

    clearError(`member-${index}-${field}`);
    setShowWhatsAppPopup(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newErrors: Record<string, string> = {};

    if (!teamName.trim()) {
      newErrors.teamName = "This field is required.";
    }

    members.forEach((member, index) => {
      if (!member.name.trim()) {
        newErrors[`member-${index}-name`] = "This field is required.";
      }

      if (!/^[0-9]{10}$/.test(member.phone)) {
        newErrors[`member-${index}-phone`] =
          "Enter a valid 10-digit phone number.";
      }

      if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(member.email)) {
        newErrors[`member-${index}-email`] =
          "Enter a valid Gmail address.";
      }

      if (!member.receipt) {
        newErrors[`member-${index}-receipt`] =
          "Payment receipt is required.";
      } else if (
        !["image/png", "image/jpeg", "application/pdf"].includes(
          member.receipt.type
        )
      ) {
        newErrors[`member-${index}-receipt`] =
          "Upload a PNG, JPG or PDF receipt.";
      }
    });

    try {
      const url = new URL(githubLink);

      if (
        url.hostname !== "github.com" ||
        url.pathname.split("/").filter(Boolean).length < 2
      ) {
        throw new Error();
      }
    } catch {
      newErrors.githubLink = "Enter a valid GitHub project link.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setShowWhatsAppPopup(false);
      return;
    }

    

    setShowWhatsAppPopup(true);
  };

  const hasWhatsAppLink =
    WHATSAPP_INVITE_LINK.trim().length > 0;

  const qrCodeUrl = hasWhatsAppLink
    ? `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(
        WHATSAPP_INVITE_LINK
      )}`
    : "";

  return (
    <section className="team-form-section">
      <div className="section-heading">
        <h2>Team Registration</h2>
      </div>

      <form className="team-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="teamName">Team Name</label>
          <input
            id="teamName"
            type="text"
            placeholder="Enter your team name"
            value={teamName}
            className={errors.teamName ? "invalid" : ""}
            onChange={(e) => {
              setTeamName(e.target.value);
              clearError("teamName");
            }}
          />
          {errors.teamName && (
            <span className="field-error">{errors.teamName}</span>
          )}
        </div>

        <div className="form-group">
          <label>Number of Team Members</label>
          <div className="team-size-options">
            <button
              type="button"
              className={`size-option ${teamSize === 3 ? "selected" : ""}`}
              aria-pressed={teamSize === 3}
              onClick={() => handleTeamSizeChange(3)}
            >
              3 Members
            </button>

            <button
              type="button"
              className={`size-option ${teamSize === 4 ? "selected" : ""}`}
              aria-pressed={teamSize === 4}
              onClick={() => handleTeamSizeChange(4)}
            >
              4 Members
            </button>
          </div>
        </div>

        {members.map((member, index) => (
          <div className="member-card" key={index}>
            <div className="member-heading">
              <h3>Member {index + 1}</h3>
              <span>Member details</span>
            </div>

            <div className="form-group">
              <label htmlFor={`name-${index}`}>Full Name</label>
              <input
                id={`name-${index}`}
                type="text"
                placeholder="Enter full name"
                value={member.name}
                className={errors[`member-${index}-name`] ? "invalid" : ""}
                onChange={(e) =>
                  updateMember(index, "name", e.target.value)
                }
              />
              {errors[`member-${index}-name`] && (
                <span className="field-error">
                  {errors[`member-${index}-name`]}
                </span>
              )}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor={`phone-${index}`}>Phone Number</label>
                <input
                  id={`phone-${index}`}
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  placeholder="10-digit phone number"
                  value={member.phone}
                  maxLength={10}
                  className={errors[`member-${index}-phone`] ? "invalid" : ""}
                  onChange={(e) =>
                    updateMember(index, "phone", e.target.value)
                  }
                />
                {errors[`member-${index}-phone`] && (
                  <span className="field-error">
                    {errors[`member-${index}-phone`]}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor={`email-${index}`}>Gmail Address</label>
                <input
                  id={`email-${index}`}
                  type="email"
                  placeholder="example@gmail.com"
                  value={member.email}
                  className={errors[`member-${index}-email`] ? "invalid" : ""}
                  onChange={(e) =>
                    updateMember(index, "email", e.target.value)
                  }
                />
                {errors[`member-${index}-email`] && (
                  <span className="field-error">
                    {errors[`member-${index}-email`]}
                  </span>
                )}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor={`receipt-${index}`}>
                Eventshub Payment Receipt
              </label>

              <label
                className={`upload-box ${
                  errors[`member-${index}-receipt`] ? "upload-invalid" : ""
                }`}
                htmlFor={`receipt-${index}`}
              >
                {member.receipt ? (
                  <>
                    <FileCheck size={24} />
                    <span>{member.receipt.name}</span>
                  </>
                ) : (
                  <>
                    <UploadCloud size={24} />
                    <span>Upload payment receipt</span>
                    <small>
                      Receipt must display the Eventshub transaction ID.
                      PNG, JPG or PDF.
                    </small>
                  </>
                )}
              </label>

              <input
                id={`receipt-${index}`}
                className="file-input"
                type="file"
                accept=".png,.jpg,.jpeg,.pdf"
                onChange={(e) =>
                  updateMember(
                    index,
                    "receipt",
                    e.target.files?.[0] ?? null
                  )
                }
              />

              {errors[`member-${index}-receipt`] && (
                <span className="field-error">
                  {errors[`member-${index}-receipt`]}
                </span>
              )}
            </div>
          </div>
        ))}

        <div className="form-group">
          <label htmlFor="githubLink">Project GitHub Link</label>
          <input
            id="githubLink"
            type="url"
            placeholder="https://github.com/username/repository"
            value={githubLink}
            className={errors.githubLink ? "invalid" : ""}
            onChange={(e) => {
              setGithubLink(e.target.value);
              clearError("githubLink");
            }}
          />
          {errors.githubLink && (
            <span className="field-error">{errors.githubLink}</span>
          )}
        </div>
<button type="submit" className="submit-button">
          Submit Registration
        </button>
      </form>

      {/* WhatsApp popup */}
      {showWhatsAppPopup && (
        <div
          role="presentation"
          onClick={() => setShowWhatsAppPopup(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "rgba(10, 15, 25, 0.72)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            backdropFilter: "blur(5px)",
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="whatsapp-title"
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "430px",
              background: "#ffffff",
              borderRadius: "20px",
              padding: "32px 26px",
              textAlign: "center",
              boxShadow: "0 25px 80px rgba(0,0,0,0.25)",
            }}
          >
            <button
              type="button"
              onClick={() => setShowWhatsAppPopup(false)}
              aria-label="Close popup"
              style={{
                position: "absolute",
                top: "14px",
                right: "14px",
                border: "none",
                background: "#f1f5f9",
                borderRadius: "50%",
                width: "34px",
                height: "34px",
                display: "grid",
                placeItems: "center",
                cursor: "pointer",
              }}
            >
              <X size={18} />
            </button>

            <div
              style={{
                width: "62px",
                height: "62px",
                borderRadius: "50%",
                background: "#dcfce7",
                color: "#16a34a",
                display: "grid",
                placeItems: "center",
                margin: "0 auto 16px",
              }}
            >
              <CheckCircle2 size={32} />
            </div>

            <h2
              id="whatsapp-title"
              style={{
                fontSize: "23px",
                fontWeight: 750,
                color: "#172033",
                marginBottom: "10px",
              }}
            >
              Receipts uploaded!
            </h2>

            <p
              style={{
                color: "#64748b",
                fontSize: "14px",
                lineHeight: 1.6,
                marginBottom: "22px",
              }}
            >
              All {members.length} team members have provided their payment
              receipts. Join the official WhatsApp group for event updates.
            </p>

            {hasWhatsAppLink ? (
              <>
                <div
                  style={{
                    display: "inline-flex",
                    padding: "12px",
                    border: "1px solid #e2e8f0",
                    borderRadius: "14px",
                    marginBottom: "20px",
                  }}
                >
                  <img
                    src={qrCodeUrl}
                    alt="WhatsApp group QR code"
                    width="210"
                    height="210"
                    style={{ display: "block" }}
                  />
                </div>

                <a
                  href={WHATSAPP_INVITE_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "9px",
                    width: "100%",
                    padding: "14px",
                    background: "#16a34a",
                    color: "#ffffff",
                    textDecoration: "none",
                    borderRadius: "10px",
                    fontWeight: 650,
                    fontSize: "14px",
                  }}
                >
                  <MessageCircle size={19} />
                  Join WhatsApp Group
                </a>
              </>
            ) : (
              <div
                style={{
                  background: "#f8fafc",
                  border: "1px dashed #cbd5e1",
                  borderRadius: "12px",
                  padding: "22px 15px",
                  color: "#64748b",
                  fontSize: "13px",
                  lineHeight: 1.6,
                }}
              >
                <MessageCircle
                  size={30}
                  color="#16a34a"
                  style={{ margin: "0 auto 10px" }}
                />
                The official WhatsApp QR code will appear here once the
                group invite link is configured.
              </div>
            )}

          </div>
        </div>
      )}
    </section>
  );
}
