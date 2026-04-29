/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

export const PostUserLogin = (body, callback) => ({type: 'POST_USER_LOGIN', body, callback});
export const PostUserForgotPassword = (body, callback) => ({type: 'POST_USER_FORGOT_PASSWORD', body, callback});
export const PostUserOtpVerification = (body, callback) => ({type: 'POST_USER_OTP_VERIFICATION', body, callback});
export const PostUserResetPassword = (body, callback) => ({type: 'POST_USER_RESET_PASSWORD', body, callback});
