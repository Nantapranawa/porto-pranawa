import { NextResponse } from "next/server";
import type { ContactFormData, ApiResponse } from "@/lib/types";

/**
 * @swagger
 * /api/contact:
 *   post:
 *     summary: Submit contact form
 *     description: Receives a contact form submission with name, email, and message.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - message
 *             properties:
 *               name:
 *                 type: string
 *                 example: "John Doe"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: "john@example.com"
 *               message:
 *                 type: string
 *                 example: "Hello, I'd like to discuss a project."
 *     responses:
 *       200:
 *         description: Message sent successfully
 *       400:
 *         description: Validation error — missing or invalid fields
 *       500:
 *         description: Internal server error
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactFormData;

    // Validate required fields
    if (!body.name || !body.email || !body.message) {
      const response: ApiResponse = {
        success: false,
        error: "All fields (name, email, message) are required.",
      };
      return NextResponse.json(response, { status: 400 });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      const response: ApiResponse = {
        success: false,
        error: "Please provide a valid email address.",
      };
      return NextResponse.json(response, { status: 400 });
    }

    // TODO: Implement actual email sending logic (e.g., Resend, SendGrid, Nodemailer)
    // For now, just log and return success
    console.log("Contact form submission:", body);

    const response: ApiResponse = {
      success: true,
      data: { message: "Your message has been sent successfully!" },
    };

    return NextResponse.json(response, { status: 200 });
  } catch {
    const response: ApiResponse = {
      success: false,
      error: "An unexpected error occurred. Please try again later.",
    };
    return NextResponse.json(response, { status: 500 });
  }
}
