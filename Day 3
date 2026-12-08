LeadFlow AI — Day 3

Milestone: Make.com Automation & API Integration

Project Overview

Day 3 focuses on connecting the custom LeadFlow AI REST API to Make.com to automate incoming lead processing.

The goal is to create an automated workflow that receives lead information through a webhook, sends the data to the Google Apps Script API, and stores successfully submitted leads in Google Sheets CRM.

1. Webhook Configuration

Platform: Make.com

Module: Webhooks

Trigger: Custom Webhook

Purpose: Receive incoming lead information.

Data format: JSON

Webhook Status: [Pending verification]

2. HTTP Request Configuration

Connect the Make.com webhook to the custom Google Apps Script REST API.

Module: HTTP

Method: POST

Content-Type: application/json

Authentication: API Key

Destination: LeadFlow AI REST API

Purpose: Forward incoming lead information to the API for validation and CRM storage.

3. Data Mapping

Map the incoming webhook fields to the API request body.

Webhook Field

API Field

Customer Name

customer

Customer Email

email

Phone Number

phone

Service Requested

service

Customer Message

message

Adjust field names to match the actual API implementation.

4. Test Payload

Example JSON payload:

{
  "customer": "David Wilson",
  "email": "david@example.com",
  "phone": "09171234567",
  "service": "AC Repair",
  "message": "My air conditioner needs repair."
}

5. API Response

Expected successful response:

{
  "success": true,
  "leadId": "LF-8D50C5FC",
  "message": "Lead created successfully"
}

Expected HTTP Status: 200 OK

Replace this example with the actual Make.com execution response.

6. CRM Verification

Verify that the submitted lead appears correctly in the Google Sheets CRM.

Verification checklist:

Lead successfully received by webhook

HTTP request executed successfully

API authentication passed

Required fields validated

Unique lead ID generated

Lead saved in Google Sheets

Customer information correctly mapped

7. Screenshots of Successful Execution

Add screenshots documenting the actual Make.com execution.

Recommended screenshots:

Make.com webhook configuration

Webhook successfully receiving test data

HTTP module configuration

Successful HTTP response

Complete Make.com scenario execution

Google Sheets CRM showing the submitted lead

Screenshot Folder:

day-03-make-automation/
└── screenshots/
    ├── 01-webhook-configuration.png
    ├── 02-webhook-test.png
    ├── 03-http-configuration.png
    ├── 04-api-response.png
    ├── 05-successful-execution.png
    └── 06-crm-verification.png

8. Technology Stack

Make.com — Workflow automation

Google Apps Script — REST API backend

Google Sheets — CRM database

JavaScript — API logic

JSON — Data exchange

Postman — API testing

9. Development Progress

Day

Milestone

Status

Day 1

Project setup and architecture

Completed

Day 2

Custom REST API development

Completed

Day 3

Make.com automation integration

In Progress

10. Next Milestone — Day 4

Automated Lead Processing & Follow-Up

Planned tasks:

Complete end-to-end automation testing

Add lead qualification logic

Configure automated follow-up triggers

Connect OpenAI API for AI-powered lead qualification

Improve error handling and workflow reliability

Project Goal

Build LeadFlow AI into an intelligent lead management system that helps HVAC and plumbing businesses capture leads, automate customer communication, qualify prospects, and convert more inquiries into paying customers.
