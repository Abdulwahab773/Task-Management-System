import UserModel from "../models/UserModel.js";
import nodemailer from "nodemailer";
import { v4 as uuidv4 } from "uuid";
import bcrypt, { hash } from "bcryptjs";
import jwt from "jsonwebtoken";
import OtpModel from "../models/OtpModel.js";

export const addUserController = async (req, res) => {
  try {
    const { name, email, title, role } = req.body;

    if (!name || !email || !title || !role) {
      return res.status(400).json({
        message: "required fields are missing",
        status: false
      })
    }

    const user = await UserModel.findOne({ email });

    if (user) {
      return res.status(400).json({
        message: "email address already exists",
        status: false
      })
    }

    const otp = uuidv4().slice(0, 8);

    const hashPassword = await bcrypt.hash(otp, 10);

    const body = {
      ...req.body,
      password: hashPassword
    };

    await UserModel.create(body);

    const transporter = nodemailer.createTransport({
      service: "Gmail",
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL,
        pass: process.env.APP_PASS
      }
    });


    await transporter.sendMail({
      from: process.env.EMAIL,
      to: email,
      subject: "Verification Email",
      html: `
<span style="display:none;max-height:0px;overflow:hidden;font-size:1px;line-height:1px;color:#ffffff;opacity:0;">
  You’ve been added to TaskMe — here are your login details.
</span>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f7fb;padding:32px 16px;font-family:system-ui,-apple-system,Segoe UI,Roboto,'Helvetica Neue',Arial,'Noto Sans',sans-serif;">
  <tr>
    <td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 6px 18px rgba(15,23,42,0.08);">
        
        <!-- Header -->
        <tr>
          <td style="padding:28px 32px;border-bottom:1px solid #eef2f7;">
            <div style="display:flex;align-items:center;gap:12px;">
              <!-- Simple logo circle -->
              <div style="width:48px;height:48px;border-radius:10px;background:#1f6feb;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:18px;">
                T
              </div>
              <div>
                <div style="font-size:18px;color:#0f172a;font-weight:700;">TaskMe</div>
                <div style="font-size:13px;color:#64748b;margin-top:2px;">Productivity, simplified</div>
              </div>
            </div>
          </td>
        </tr>

        <!-- Body -->
        <tr>
          <td style="padding:28px 32px;">
            <h1 style="margin:0 0 12px 0;font-size:20px;color:#0f172a;">Welcome to TaskMe, ${name} 👋</h1>

            <p style="color:#334155;margin:0 0 18px 0;line-height:1.5;">
              You’ve been added to TaskMe App As <strong>${title}</strong>. Below are your login details — use them to sign in and get started.
            </p>

            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:18px 0;">
              <tr>
                <td style="background:#f1f5f9;padding:14px;border-radius:8px;border:1px solid #e6eef8;">
                  <div style="font-size:13px;color:#0f172a;font-weight:600;margin-bottom:6px;">Email</div>
                  <div style="font-size:14px;color:#0f172a;">${email}</div>

                  <div style="height:8px;"></div>

                  <div style="font-size:13px;color:#0f172a;font-weight:600;margin-bottom:6px;">Password</div>
                  <div style="background:#fff;border:1px dashed #dbeafe;padding:10px;border-radius:6px;display:inline-block;font-family:monospace;font-size:15px;color:#0b1220;">
                    ${otp}
                  </div>
                </td>
              </tr>
            </table>

            <!-- CTA -->
            <div style="margin:18px 0;">
              <a href="#" style="display:inline-block;text-decoration:none;background:#1f6feb;color:#ffffff;padding:12px 20px;border-radius:10px;font-weight:600;">
                Sign in to TaskMe
              </a>
            </div>

            <p style="color:#475569;font-size:13px;line-height:1.5;margin:16px 0 0 0;">
              If you did not expect this invitation, you can safely ignore this email or contact your administrator.
            </p>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="padding:20px 32px;background:#fbfdff;border-top:1px solid #eef2f7;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
              <div style="font-size:13px;color:#64748b;">
                © <span id="year">${new Date().getFullYear()}</span> TaskMe. All rights reserved.
              </div>
              <div style="font-size:13px;color:#64748b;">
                <a href="#" style="color:#1f6feb;text-decoration:none;">Need help?</a>
              </div>
            </div>
          </td>
        </tr>

      </table>
    </td>
  </tr>
</table>`})


    res.status(200).json({
      message: "User Added Successfully.",
      status: true,
    })


  } catch (error) {
    res.status(400).json({
      message: error.message || "something went wrong",
      status: false
    })
  }

}


export const loginController = async (req, res) => {

  try {

    const { email, password } = req.body;

    if (!email, !password) {
      return res.status(400).json({
        message: "required fields are missing",
        status: false
      })
    }

    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "Invalid Email OR Password",
        status: false
      })
    }

    const comparePass = await bcrypt.compare(password, user.password);

    if (!comparePass) {
      return res.status(400).json({
        message: "Invalid Email or Password!",
        status: false,
      });
    }


    const secretKey = process.env.SECRET_KEY;

    const token = jwt.sign({ _id: user._id }, secretKey, {
      expiresIn: "24h",
    })

    const userData = {
      name: user.name,
      email: user.email,
      _id: user._id
    }


    return res.status(200).json({
      message: "Successfully Loged In!",
      status: true,
      data: userData,
      token,
    });


  } catch (error) {
    res.status(400).json({
      message: error.message || "something went wrong.",
      status: false
    })
  }
}






















export const otpVerifyController = async (req, res) => {
  const { otp, email } = req.body;

  if (!otp || !email) {
    return res.status(400).json({
      message: "Required fields are missing",
      status: false
    });
  }

  const isExist = await OtpModel.findOne({ email, isUsed: false });

  if (!isExist) {
    return res.status(400).json({
      message: "Invalid OTP",
      status: false
    });
  }

  if (isExist.otp !== otp) {
    return res.status(400).json({
      message: "Incorrect OTP",
      status: false
    });
  }

  await OtpModel.findOneAndUpdate(
    { email },
    { isUsed: true }
  );

  const user = await UserModel.findOneAndUpdate(
    { email },
    { isVerified: true },
    { new: true }
  );

  if (!user) {
    return res.status(404).json({
      message: "User not found",
      status: false
    });
  }

  return res.status(200).json({
    message: "Email Successfully Verified!",
    status: true,
    data: user
  });
};


export const resetOtpController = async (req, res) => {

  const { email } = req.body;

  if (!email) {
    return res.status(400).json({
      message: "required field are missing",
      status: false
    })
  }

  const checkOtp = await OtpModel.findOne({ email });




}