interface ContactSubmission {
  name: string;
  organization?: string;
  email: string;
  phone?: string;
  projectType: string;
  budgetRange?: string;
  projectDetails: string;
}

interface Env {
  RESEND_API_KEY: string;
}

const ALLOWED_ORIGIN = "https://digitalfrontier.pk";

const MAX_LENGTHS = {
  name: 100,
  organization: 150,
  email: 254,
  phone: 40,
  projectType: 80,
  budgetRange: 80,
  projectDetails: 5000,
};

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    // Only accept requests from the production website.
    const origin = context.request.headers.get("Origin");

    if (origin && origin !== ALLOWED_ORIGIN) {
      return Response.json(
        {
          success: false,
          message: "Request origin is not allowed.",
        },
        { status: 403 }
      );
    }

    // Require JSON.
    const contentType = context.request.headers.get("Content-Type") || "";

    if (!contentType.toLowerCase().includes("application/json")) {
      return Response.json(
        {
          success: false,
          message: "Invalid request format.",
        },
        { status: 415 }
      );
    }

    // Reject obviously oversized requests before parsing JSON.
    const contentLength = context.request.headers.get("Content-Length");

    if (contentLength && Number(contentLength) > 20_000) {
      return Response.json(
        {
          success: false,
          message: "Request is too large.",
        },
        { status: 413 }
      );
    }

    const data = (await context.request.json()) as Partial<ContactSubmission>;

    const name = typeof data.name === "string" ? data.name.trim() : "";
    const organization =
      typeof data.organization === "string"
        ? data.organization.trim()
        : "";
    const email = typeof data.email === "string" ? data.email.trim() : "";
    const phone = typeof data.phone === "string" ? data.phone.trim() : "";
    const projectType =
      typeof data.projectType === "string"
        ? data.projectType.trim()
        : "";
    const budgetRange =
      typeof data.budgetRange === "string"
        ? data.budgetRange.trim()
        : "";
    const projectDetails =
      typeof data.projectDetails === "string"
        ? data.projectDetails.trim()
        : "";

    // Required fields.
    if (!name || !email || !projectDetails) {
      return Response.json(
        {
          success: false,
          message:
            "Name, email and project details are required.",
        },
        { status: 400 }
      );
    }

    // Maximum lengths.
    if (
      name.length > MAX_LENGTHS.name ||
      organization.length > MAX_LENGTHS.organization ||
      email.length > MAX_LENGTHS.email ||
      phone.length > MAX_LENGTHS.phone ||
      projectType.length > MAX_LENGTHS.projectType ||
      budgetRange.length > MAX_LENGTHS.budgetRange ||
      projectDetails.length > MAX_LENGTHS.projectDetails
    ) {
      return Response.json(
        {
          success: false,
          message: "One or more fields are too long.",
        },
        { status: 400 }
      );
    }

    // Basic email validation.
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return Response.json(
        {
          success: false,
          message: "Please provide a valid email address.",
        },
        { status: 400 }
      );
    }

    // Reject control characters from header-sensitive fields.
    if (
      /[\r\n]/.test(email) ||
      /[\r\n]/.test(name) ||
      /[\r\n]/.test(subjectSafe(projectType))
    ) {
      return Response.json(
        {
          success: false,
          message: "Invalid characters detected.",
        },
        { status: 400 }
      );
    }

    // Required Cloudflare secret.
    if (!context.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is not configured.");

      return Response.json(
        {
          success: false,
          message: "Email service is not configured.",
        },
        { status: 500 }
      );
    }

    const emailHtml = `
      <div style="font-family:Arial,sans-serif;max-width:700px;margin:auto;color:#172033;">
        <h2 style="color:#0b5cff;">New Digital Frontier Project Inquiry</h2>

        <hr />

        <h3>Contact Information</h3>

        <p>
          <strong>Name:</strong>
          ${escapeHtml(name)}
        </p>

        <p>
          <strong>Organization:</strong>
          ${escapeHtml(organization || "Not provided")}
        </p>

        <p>
          <strong>Email:</strong>
          ${escapeHtml(email)}
        </p>

        <p>
          <strong>Phone:</strong>
          ${escapeHtml(phone || "Not provided")}
        </p>

        <h3>Project Information</h3>

        <p>
          <strong>Project Type:</strong>
          ${escapeHtml(projectType || "Not provided")}
        </p>

        <p>
          <strong>Budget Range:</strong>
          ${escapeHtml(budgetRange || "Not provided")}
        </p>

        <p>
          <strong>Project Details:</strong>
        </p>

        <div style="
          background:#f5f7fa;
          padding:16px;
          border-radius:8px;
          white-space:pre-wrap;
        ">
          ${escapeHtml(projectDetails)}
        </div>

        <hr />

        <p style="font-size:12px;color:#667085;">
          This inquiry was submitted through the Digital Frontier website.
        </p>
      </div>
    `;

    const resendResponse = await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${context.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Digital Frontier <info@digitalfrontier.pk>",
          to: ["info@digitalfrontier.pk"],
          reply_to: email,
          replyTo: email,
          subject: `New Project Inquiry — ${subjectSafe(projectType || "Website")}`,
          html: emailHtml,
        }),
      }
    );

    const resendData = await resendResponse.json();

    if (!resendResponse.ok) {
      console.error("Resend API error:", resendData);

      return Response.json(
        {
          success: false,
          message: "Unable to send inquiry email.",
        },
        { status: 502 }
      );
    }

    return Response.json({
      success: true,
      message: "Inquiry submitted successfully.",
    });
  } catch (error) {
    console.error("Contact API error:", error);

    return Response.json(
      {
        success: false,
        message: "Unable to process your inquiry.",
      },
      { status: 500 }
    );
  }
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function subjectSafe(value: string): string {
  return value.replace(/[\r\n]/g, " ").trim();
}