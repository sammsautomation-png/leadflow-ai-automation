exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: { "Content-Type": "application/json", "Allow": "POST" },
      body: JSON.stringify({ success: false, message: "Method not allowed." })
    };
  }

  const webhookUrl = process.env.MAKE_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error("MAKE_WEBHOOK_URL is not configured.");
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ success: false, message: "Lead submission is not configured yet." })
    };
  }

  let submittedLead;
  try {
    submittedLead = JSON.parse(event.body || "{}");
  } catch (_error) {
    return {
      statusCode: 400,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ success: false, message: "Invalid request data." })
    };
  }

  // Forward only the eight fields requested for the lead sheet.
  const allowedFields = [
    "first_name",
    "last_name",
    "email",
    "phone",
    "service_type",
    "service_detail",
    "problem_description",
    "urgency"
  ];
  const lead = {};
  for (const field of allowedFields) {
    lead[field] = submittedLead[field];
  }

  const missing = allowedFields.filter((field) =>
    typeof lead[field] !== "string" || !lead[field].trim()
  );

  if (missing.length) {
    return {
      statusCode: 400,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ success: false, message: "Please complete all eight required fields." })
    };
  }

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead)
    });

    if (!upstream.ok) {
      console.error("Make webhook returned HTTP", upstream.status);
      return {
        statusCode: 502,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ success: false, message: "The automation service did not accept the request." })
      };
    }

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ success: true })
    };
  } catch (error) {
    console.error("Unable to reach Make webhook:", error);
    return {
      statusCode: 502,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ success: false, message: "Unable to reach the automation service." })
    };
  }
};
