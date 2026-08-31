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

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const data = (await context.request.json()) as ContactSubmission;

    // Basic validation
    if (
      !data.name?.trim() ||
      !data.email?.trim() ||
      !data.projectDetails?.trim()
    ) {
      return Response.json(
        {
          success: false,
          message: "Name, email and project details are required.",
        },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(data.email.trim())) {
      return Response.json(
        {
          success: false,
          message: "Please provide a valid email address.",
        },
        { status: 400 }
      );
    }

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
          ${escapeHtml(data.name)}
        </p>

        <p>
          <strong>Organization:</strong>
          ${escapeHtml(data.organization || "Not provided")}
        </p>

        <p>
          <strong>Email:</strong>
          ${escapeHtml(data.email)}
        </p>

        <p>
          <strong>Phone:</strong>
          ${escapeHtml(data.phone || "Not provided")}
        </p>

        <h3>Project Information</h3>

        <p>
          <strong>Project Type:</strong>
          ${escapeHtml(data.projectType)}
        </p>

        <p>
          <strong>Budget Range:</strong>
          ${escapeHtml(data.budgetRange || "Not provided")}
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
          ${escapeHtml(data.projectDetails)}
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
          from: "Digital Frontier <contact@digitalfrontier.pk>",
          to: ["sabdal89@gmail.com"],
          reply_to: data.email,
          subject: `New Project Inquiry — ${data.projectType}`,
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