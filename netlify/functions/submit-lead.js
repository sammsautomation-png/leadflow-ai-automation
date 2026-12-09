exports.handler = async function (event) {
  const headers = {
    "Content-Type": "application/json",
    "Cache-Control": "no-store"
  };

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: { ...headers, "Allow": "POST" },
      body: JSON.stringify({
        success: false,
        message: "Method not allowed."
      })
    };
  }

  // Keep the Make webhook URL in Netlify environment variables.
  // Never place the webhook URL or Apps Script API key in browser code.
  const webhookUrl = process.env.MAKE_WEBHOOK_URL;

  if (!webhookUrl) {
    console.error("MAKE_WEBHOOK_URL is not configured.");
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        success: false,
        message: "Lead submission is not configured yet."
      })
    };
  }

  let submittedLead;

  try {
    submittedLead = JSON.parse(event.body || "{}");
  } catch (_error) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({
        success: false,
        message: "Invalid request data."
      })
    };
  }

  // Translate the website form names to the Apps Script API field names.
  const lead = {
    first_name: submittedLead.first_name,
    last_name: submittedLead.last_name,
    email: submittedLead.email,
    phone: submittedLead.phone,
    service_category:
      submittedLead.service_category || submittedLead.service_type,
    specific_service:
      submittedLead.specific_service || submittedLead.service_detail,
    problem_description: submittedLead.problem_description,
    urgency: submittedLead.urgency,
    lead_source: "Website",
    lead_status: "New"
  };

  const requiredFields = [
    "first_name",
    "last_name",
    "email",
    "phone",
    "service_category",
    "specific_service",
    "problem_description",
    "urgency"
  ];

  const missingFields = requiredFields.filter((field) =>
    typeof lead[field] !== "string" || !lead[field].trim()
  );

  if (missingFields.length > 0) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({
        success: false,
        message: "Please complete all required fields.",
        missing_fields: missingFields
      })
    };
  }

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(lead)
    });

    if (!upstream.ok) {
      console.error("Make webhook returned HTTP", upstream.status);
      return {
        statusCode: 502,
        headers,
        body: JSON.stringify({
          success: false,
          message: "The automation service did not accept the request."
        })
      };
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        message: "Lead submitted to the automation webhook."
      })
    };
  } catch (error) {
    console.error("Unable to reach Make webhook:", error);
    return {
      statusCode: 502,
      headers,
      body: JSON.stringify({
        success: false,
        message: "Unable to reach the automation service."
      })
    };
  }
};
