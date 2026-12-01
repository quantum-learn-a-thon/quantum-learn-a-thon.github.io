
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { UploadCloud, FileCheck } from "lucide-react";

type Member = {
  name: string;
  phone: string;
  email: string;
  receipt: File | null;
};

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
  const [message, setMessage] = useState("");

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
    setMessage("");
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
    setMessage("");

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setMessage(
      "All frontend validations passed! Backend submission is not connected yet."
    );
  };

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

        {message && (
          <div className="form-message" role="status">
            {message}
          </div>
        )}

        <button type="submit" className="submit-button">
          Submit Registration
        </button>
      </form>
    </section>
  );
}
